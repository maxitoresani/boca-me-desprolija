"use client";

import React, { useEffect, useState } from "react";
import {
  Bot,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Flame,
  HeartHandshake,
  History,
  Image as ImageIcon,
  MessageSquareQuote,
  Music,
  Newspaper,
  Share2,
  ShieldCheck,
  Star,
  Trophy,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { BOCA_CHICANAS, MODULES, ModuleKey } from "@/data/siteConfig";
import { BOCA_EFEMERIDES, EfemerideItem, getTodayEfemeride } from "@/data/efemerides";
import { SAFE_MEDIA_REPOSITORY } from "@/data/media";
import { CURATED_NEWS, CuratedNewsItem, JOURNALIST_QUOTES, JournalistQuote } from "@/data/newsAndQuotes";
import {
  CURRENT_MANAGER,
  FIXTURE_MATCHES,
  INITIAL_TRANSFERS,
  SQUAD_PLAYERS,
  TransferMove,
} from "@/data/clubData";
import { AUDIO_QUOTES } from "@/data/cultureData";
import { shareAudioToWhatsApp } from "@/lib/shareAudio";
import { trackAnalyticsEvent } from "@/lib/trackAnalytics";
import { useAppPreferences } from "./ThemeProvider";
import { CountdownBanner } from "./CountdownBanner";
import { TopSupportBar } from "./modules/TopSupportBar";
import { InstallAppButton } from "./InstallAppButton";
import { FanPollsSection } from "./modules/FanPollsSection";
import { BocaTriviaCard } from "./modules/BocaTriviaCard";
import { ComingSoonLanding } from "./ComingSoonLanding";

const MODULE_ICONS: Record<ModuleKey, React.ReactNode> = {
  countdown: <Calendar className="h-5 w-5" />,
  news: <Newspaper className="h-5 w-5" />,
  quotes: <MessageSquareQuote className="h-5 w-5" />,
  fixture: <Calendar className="h-5 w-5" />,
  squad: <Users className="h-5 w-5" />,
  stats: <Trophy className="h-5 w-5" />,
  history: <History className="h-5 w-5" />,
  idols: <Star className="h-5 w-5" />,
  audio_quotes: <Volume2 className="h-5 w-5" />,
  music: <Music className="h-5 w-5" />,
  wallpapers: <ImageIcon className="h-5 w-5" />,
  ai_assistant: <Bot className="h-5 w-5" />,
  polls: <Flame className="h-5 w-5" />,
  fan_ranking: <Trophy className="h-5 w-5" />,
  prode: <Trophy className="h-5 w-5" />,
  support: <HeartHandshake className="h-5 w-5" />,
};

const LOWER_CARD_KEYS: ModuleKey[] = [
  "fixture",
  "squad",
  "audio_quotes",
];

export function HomePreview() {
  const { enabledModules, setManifestoOpen, comingSoonMode, isPreviewBypass } =
    useAppPreferences();
  const [chicanaIdx, setChicanaIdx] = useState(0);
  const [newsFilter, setNewsFilter] = useState<string>("Todas");
  const [quotePlatform, setQuotePlatform] = useState<string>("Todas");
  const [expandedCard, setExpandedCard] = useState<ModuleKey | null>(null);
  const [matchTab, setMatchTab] = useState<"upcoming" | "finished">("upcoming");
  const [squadTab, setSquadTab] = useState<"plantel" | "mercado">("plantel");
  const [posFilter, setPosFilter] = useState<string>("Todos");
  const [playingAudioQuoteId, setPlayingAudioQuoteId] = useState<string | null>(null);
  const [efemerideModalOpen, setEfemerideModalOpen] = useState(false);
  const [todayEfemeride, setTodayEfemeride] = useState<EfemerideItem | null>(null);
  const [selectedEfemeride, setSelectedEfemeride] = useState<EfemerideItem | null>(null);
  const [liveNews, setLiveNews] = useState<CuratedNewsItem[]>(CURATED_NEWS);
  const [liveQuotes, setLiveQuotes] = useState<JournalistQuote[]>(JOURNALIST_QUOTES);
  const [liveTransfers, setLiveTransfers] = useState<TransferMove[]>(INITIAL_TRANSFERS);

  useEffect(() => {
    setTodayEfemeride(getTodayEfemeride(new Date()));

    fetch(`/api/site-data?t=${Date.now()}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((data: {
        connected?: boolean;
        settings?: { modules_config?: { transfers?: TransferMove[] } } | null;
        curatedItems?: Array<{
          id: string;
          item_type: string;
          title?: string;
          body: string;
          author_or_source: string;
          platform?: string;
          source_url: string;
          image_url?: string;
          status: string;
          created_at: string;
        }>;
      }) => {
        if (!data.connected || !data.curatedItems) return;
        const approved = data.curatedItems.filter((i) => i.status === "approved");
        const dbNews: CuratedNewsItem[] = approved
          .filter((i) => i.item_type === "news")
          .map((i) => ({
            id: i.id,
            title: i.title || i.body.slice(0, 72),
            summary: i.body,
            source: i.author_or_source,
            category: "Oficial",
            publishedAt: "Recién aprobado",
            url: i.source_url,
            image: i.image_url || "/images/bombonera-noche.jpg",
          }));
        const dbQuotes: JournalistQuote[] = approved
          .filter((i) => i.item_type === "quote")
          .map((i) => ({
            id: i.id,
            author: i.author_or_source,
            handle: i.platform || "X",
            platform: (["X", "Instagram", "YouTube", "Radio/TV"].includes(i.platform || "")
              ? i.platform
              : "X") as JournalistQuote["platform"],
            quote: i.body,
            date: "Recién aprobado",
            sourceUrl: i.source_url,
            verifiedSource: true,
          }));

        if (dbNews.length > 0) setLiveNews([...dbNews, ...CURATED_NEWS]);
        if (dbQuotes.length > 0) setLiveQuotes([...dbQuotes, ...JOURNALIST_QUOTES]);
        const dbTransfers = data.settings?.modules_config?.transfers;
        if (Array.isArray(dbTransfers) && dbTransfers.length > 0) {
          setLiveTransfers([...dbTransfers, ...INITIAL_TRANSFERS]);
        }
      })
      .catch(() => {
        // mantener datos iniciales
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setChicanaIdx((i) => (i + 1) % BOCA_CHICANAS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const lowerCards = MODULES.filter(
    (m) => LOWER_CARD_KEYS.includes(m.key) && enabledModules[m.key]
  );

  const newsCategories = ["Todas", "Oficial", "Plantel", "Institucional", "Juveniles"];
  const filteredNews =
    newsFilter === "Todas"
      ? liveNews
      : liveNews.filter((n) => n.category === newsFilter);

  const quotePlatforms = ["Todas", "X", "Instagram", "YouTube", "Radio/TV"];
  const filteredQuotes =
    quotePlatform === "Todas"
      ? liveQuotes
      : liveQuotes.filter((q) => q.platform === quotePlatform);

  const matches = FIXTURE_MATCHES.filter((m) => m.status === matchTab);
  const featuredAudio =
    AUDIO_QUOTES.find((q) => q.id === "basile-cerrar-el-estadio") ?? AUDIO_QUOTES[0];
  const isFeaturedPlaying = featuredAudio ? playingAudioQuoteId === featuredAudio.id : false;
  const players =
    posFilter === "Todos"
      ? SQUAD_PLAYERS
      : SQUAD_PLAYERS.filter((p) => p.position === posFilter);

  if (comingSoonMode && !isPreviewBypass) {
    return <ComingSoonLanding />;
  }

  return (
    <main className="relative z-20 mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 space-y-6">
      {/* Efeméride / Día Importante de Boca (ej. 12/12 Día del Hincha) */}
      {todayEfemeride && (
        <section className="rounded-2xl border border-yellow-400/50 boca-gold-gradient px-4 py-3 text-[#041024] shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedEfemeride(todayEfemeride)}
            className="flex items-center gap-2.5 text-left cursor-pointer hover:opacity-90"
          >
            <Flame className="h-5 w-5 shrink-0" />
            <div className="text-xs sm:text-sm">
              <strong className="font-black">
                Hoy {String(todayEfemeride.day).padStart(2, "0")}/
                {String(todayEfemeride.month).padStart(2, "0")} — {todayEfemeride.title}:
              </strong>{" "}
              {todayEfemeride.description}{" "}
              <span className="underline font-extrabold">Ver historia y plantel →</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setEfemerideModalOpen((o) => !o)}
            className="shrink-0 rounded-xl bg-[#041024] px-3 py-1.5 text-[11px] font-bold text-yellow-300 cursor-pointer"
          >
            {efemerideModalOpen ? "Ocultar días importantes" : "Ver días importantes"}
          </button>
        </section>
      )}

      {efemerideModalOpen && (
        <section className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BOCA_EFEMERIDES.map((ef) => (
            <button
              key={ef.id}
              type="button"
              onClick={() => setSelectedEfemeride(ef)}
              className="text-left rounded-xl border border-[var(--border-subtle)] bg-black/20 p-3 space-y-1 hover:border-yellow-400/60 transition cursor-pointer"
            >
              <div className="text-[11px] font-black text-[var(--accent-gold)]">
                {String(ef.day).padStart(2, "0")}/{String(ef.month).padStart(2, "0")}
                {ef.year ? ` • ${ef.year}` : ""}
              </div>
              <div className="text-xs font-bold text-[var(--text-primary)]">{ef.title}</div>
              <p className="text-[11px] text-[var(--text-muted)]">{ef.description}</p>
              <div className="pt-1 text-[11px] font-bold text-[var(--accent-gold)]">
                Ver historia y plantel →
              </div>
            </button>
          ))}
        </section>
      )}

      {selectedEfemeride && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedEfemeride(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl border border-yellow-400/40 bg-[#041024] text-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEfemeride(null)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
              aria-label="Cerrar efeméride"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8 space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3 py-0.5 text-[11px] font-extrabold text-yellow-300">
                <Flame className="h-3.5 w-3.5" />
                {selectedEfemeride.fullDate}
              </div>
              <h3 className="text-xl font-black text-white">{selectedEfemeride.title}</h3>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
              <div className="text-xs font-extrabold uppercase text-sky-300">
                Historia y Contexto
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                {selectedEfemeride.context}
              </p>
            </div>

            {selectedEfemeride.campaignSummary && (
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4 space-y-1.5">
                <div className="text-xs font-extrabold uppercase text-yellow-300">
                  Reseña de la Campaña
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  {selectedEfemeride.campaignSummary}
                </p>
              </div>
            )}

            {selectedEfemeride.coach && (
              <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-3 text-xs sm:text-sm">
                <span className="font-extrabold text-yellow-300">Cuerpo Técnico: </span>
                <span className="text-slate-100">{selectedEfemeride.coach}</span>
              </div>
            )}

            {selectedEfemeride.lineup && selectedEfemeride.lineup.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4 space-y-2">
                <div className="text-xs font-extrabold uppercase text-yellow-300">
                  Plantel Campeón
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedEfemeride.lineup.map((player, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-100"
                    >
                      {player}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedEfemeride.curiousFact && (
              <div className="rounded-2xl border border-yellow-400/35 bg-yellow-400/10 p-3.5 text-xs sm:text-sm text-yellow-100">
                <span className="font-extrabold text-yellow-300">Dato curioso: </span>
                {selectedEfemeride.curiousFact}
              </div>
            )}

            <div className="flex justify-end pt-1">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `🔵🟡 Efeméride de Boca (${selectedEfemeride.fullDate}): ${selectedEfemeride.title}\n${selectedEfemeride.description}\n\nLeé la historia completa en Boca me desprolija 👉 https://www.bocamedesprolija.com.ar`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30"
              >
                <Share2 className="h-3.5 w-3.5" />
                Compartir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FILA 1: 50% Panel Principal | 50% Banca el Proyecto + Cuenta Regresiva */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] shadow-2xl flex flex-col justify-between min-h-[260px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/hinchada-azul-oro.jpg')" }}
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

          <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-between h-full gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-[#041024]/75 px-3 py-1 text-[11px] font-bold text-yellow-300 backdrop-blur">
                <Flame className="h-3.5 w-3.5 text-yellow-400" />
                <span>{BOCA_CHICANAS[chicanaIdx]}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Todo el Mundo Boca,{" "}
                <span className="text-yellow-300">sin humo y en tus manos.</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Información precisa de fuentes validadas, citas de periodistas, voces originales de
                ídolos, música de cancha y comunidad bostera.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="#modulo-news"
                className="boca-gold-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-[#041024] shadow-lg transition hover:brightness-105"
              >
                Ver noticias del día
              </a>
              <button
                onClick={() => setManifestoOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20 cursor-pointer"
              >
                <HeartHandshake className="h-4 w-4 text-yellow-300" />
                Sobre el proyecto
              </button>
              <InstallAppButton />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <TopSupportBar />
          {enabledModules.countdown && (
            <CountdownBanner
              onClick={() => {
                setExpandedCard("fixture");
                setMatchTab("upcoming");
                setTimeout(() => {
                  document.getElementById("modulo-fixture")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }, 80);
              }}
            />
          )}
        </div>
      </section>

      {/* FILA 2: 50% Noticias Filtradas (Sin Humo) | 50% Panel de Citas (Con un poco de humo) */}
      {(enabledModules.news || enabledModules.quotes) && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Mitad Izquierda: Noticias Filtradas (Sin Humo) */}
          {enabledModules.news && (
            <div
              id="modulo-news"
              className={`${
                enabledModules.quotes ? "lg:col-span-6" : "lg:col-span-12"
              } rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-4 shadow-xl flex flex-col`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                    <Newspaper className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                      Noticias Filtradas (Sin Humo)
                    </h2>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Fuentes oficiales y aprobadas • Scrolleá y hacé clic para leer.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {newsCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewsFilter(cat)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      newsFilter === cat
                        ? "bg-yellow-400 text-[#041024]"
                        : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1.5">
                {filteredNews.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    className="group relative flex items-end overflow-hidden rounded-2xl border border-[var(--border-subtle)] min-h-[125px] shadow transition hover:border-yellow-400/60"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#030d1d]/95 via-[#041024]/85 to-[#041024]/45" />

                    <div className="relative z-10 p-4 text-white space-y-1 w-full">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 px-2 py-0.5 font-bold text-yellow-300">
                          <ShieldCheck className="h-3 w-3" />
                          {item.source}
                        </span>
                        <span className="text-slate-300">{item.publishedAt}</span>
                      </div>
                      <h3 className="text-sm font-extrabold leading-snug group-hover:text-yellow-300 transition">
                        {item.title}
                      </h3>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <p className="text-[11px] text-slate-200 line-clamp-2">{item.summary}</p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(
                              `https://wa.me/?text=${encodeURIComponent(
                                `🔵🟡 ${item.title} (${item.source})\nLeelo sin humo en Boca me desprolija 👉 https://www.bocamedesprolija.com.ar`
                              )}`,
                              "_blank",
                              "noopener,noreferrer"
                            );
                          }}
                          title="Compartir por WhatsApp"
                          className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2 py-1 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/35 cursor-pointer"
                        >
                          <Share2 className="h-3 w-3" />
                          WhatsApp
                        </button>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Mitad Derecha: Panel de Citas (Con un poco de humo) */}
          {enabledModules.quotes && (
            <div
              id="modulo-quotes"
              className={`${
                enabledModules.news ? "lg:col-span-6" : "lg:col-span-12"
              } rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-4 shadow-xl flex flex-col`}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                  <MessageSquareQuote className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                    Panel de Citas (Con un poco de humo)
                  </h2>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Lo que dicen periodistas e influencers en redes • Scrolleá el minuto a minuto.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {quotePlatforms.map((plat) => (
                  <button
                    key={plat}
                    onClick={() => setQuotePlatform(plat)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      quotePlatform === plat
                        ? "bg-yellow-400 text-[#041024]"
                        : "border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1.5">
                {filteredQuotes.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-black/25 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-[var(--text-primary)]">
                          {q.author}
                        </div>
                        <div className="text-[11px] text-[var(--accent-gold)]">
                          {q.handle} • {q.platform}
                        </div>
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)]">{q.date}</span>
                    </div>

                    <blockquote className="text-xs sm:text-sm italic text-[var(--text-secondary)] border-l-2 border-yellow-400 pl-3 leading-relaxed">
                      “{q.quote}”
                    </blockquote>

                    <div className="flex justify-end">
                      <a
                        href={q.sourceUrl}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-gold)] hover:underline"
                      >
                        Ver publicación original <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* FILA 2.5: Acceso Rápido — Audio del Día + Bot IA + Encuesta visible arriba */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {featuredAudio && enabledModules.audio_quotes && (
          <div className="lg:col-span-6 rounded-3xl border border-yellow-400/35 boca-glass p-5 shadow-xl flex flex-col justify-between gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl boca-gold-gradient text-[#041024]">
                  <Volume2 className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                    Audio del Día • Voces Eternas
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                    {featuredAudio.speaker} — {featuredAudio.title}
                  </h3>
                </div>
              </div>
              {enabledModules.music && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("bmd-open-music"))}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-yellow-400/35 bg-yellow-400/10 px-2.5 py-1.5 text-[11px] font-bold text-yellow-300 hover:bg-yellow-400/20 cursor-pointer"
                >
                  <Music className="h-3.5 w-3.5" />
                  Música La 12
                </button>
              )}
            </div>

            <p className="text-xs italic text-[var(--text-secondary)] border-l-2 border-yellow-400 pl-3">
              “{featuredAudio.transcript}”
            </p>

            {isFeaturedPlaying && featuredAudio.audioUrl && (
              <audio controls autoPlay className="w-full h-9">
                <source src={featuredAudio.audioUrl} type="audio/mpeg" />
              </audio>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextId = isFeaturedPlaying ? null : featuredAudio.id;
                  setPlayingAudioQuoteId(nextId);
                  if (nextId) trackAnalyticsEvent("audio_play");
                }}
                className="boca-gold-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {isFeaturedPlaying ? "Cerrar audio" : "Escuchar ahora"}
              </button>
              <button
                type="button"
                onClick={() => shareAudioToWhatsApp(featuredAudio)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                Mandar por WhatsApp
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedCard("audio_quotes");
                  setTimeout(() => {
                    document.getElementById("modulo-audio_quotes")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }, 80);
                }}
                className="text-[11px] font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer ml-auto"
              >
                Ver todos los audios →
              </button>
            </div>
          </div>
        )}

        {enabledModules.ai_assistant && (
          <div
            className={`${
              featuredAudio && enabledModules.audio_quotes ? "lg:col-span-6" : "lg:col-span-12"
            } rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 shadow-xl flex flex-col justify-between gap-3`}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-400/15 text-[var(--accent-gold)]">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                  Asistente IA Bostero
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                  Preguntale lo que quieras sobre Boca
                </h3>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Tocá una pregunta rápida para probar el Bot ahora mismo o abrí el chat para consultarle sobre copas, ídolos o fixture:
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "¿Cuántos títulos tiene Boca?",
                "¿Cuándo juega Boca con River?",
                "¿Quién es el máximo goleador?",
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("bmd-ask-bot", { detail: { question: q } }))
                  }
                  className="rounded-xl border border-yellow-400/35 bg-yellow-400/10 px-3 py-1.5 text-[11px] font-bold text-yellow-200 hover:bg-yellow-400 hover:text-[#041024] transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* FILA 3: Encuesta Bostera + Trivia Oficial visible arriba */}
      <FanPollsSection />
      <BocaTriviaCard />

      {/* FILA 4: Tarjetas que se expanden IN-PLACE desde donde están */}
      <section id="modulos-grid" className="space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
            Explorá las Secciones
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Tocá cualquier tarjeta para agrandarla desde su lugar y ver todo su contenido.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {lowerCards.map((mod) => {
            const isExpanded = expandedCard === mod.key;
            return (
              <div
                key={mod.key}
                id={`modulo-${mod.key}`}
                className={`relative overflow-hidden rounded-3xl border shadow-lg transition-all duration-300 ${
                  isExpanded
                    ? "sm:col-span-2 lg:col-span-3 border-yellow-400 ring-2 ring-yellow-400/40 boca-glass"
                    : "min-h-[175px] border-[var(--border-subtle)] hover:-translate-y-1 hover:border-yellow-400/60"
                }`}
              >
                {/* Header clickeable de la tarjeta */}
                <button
                  type="button"
                  onClick={() => setExpandedCard(isExpanded ? null : mod.key)}
                  className={`group relative w-full text-left cursor-pointer ${
                    isExpanded ? "p-5 sm:p-6 border-b border-[var(--border-subtle)]" : "h-full min-h-[175px] p-5 flex flex-col justify-between"
                  }`}
                >
                  {!isExpanded && (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url('${mod.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030d1d] via-[#041024]/75 to-[#041024]/45" />
                    </>
                  )}

                  <div
                    className={`relative z-10 flex w-full ${
                      isExpanded
                        ? "items-center justify-between gap-4"
                        : "flex-col justify-between h-full"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 w-full">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-yellow-400/35 bg-[#041024]/80 text-yellow-300 backdrop-blur">
                          {MODULE_ICONS[mod.key]}
                        </div>
                        {isExpanded && (
                          <div>
                            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                              {mod.key === "audio_quotes"
                                ? "Voces Eternas & Fondos HD"
                                : mod.title}
                            </h3>
                            <p className="text-xs text-[var(--text-muted)]">
                              {mod.key === "audio_quotes"
                                ? "Frases originales de ídolos y galería de fondos de pantalla descargables"
                                : mod.subtitle}
                            </p>
                          </div>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur shrink-0 ${
                          isExpanded
                            ? "bg-yellow-400 text-[#041024]"
                            : "bg-white/10 text-yellow-300"
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            Cerrar <ChevronUp className="h-3 w-3" />
                          </>
                        ) : (
                          <>
                            Abrir <ChevronDown className="h-3 w-3" />
                          </>
                        )}
                      </span>
                    </div>

                    {!isExpanded && (
                      <div className="mt-4 space-y-1 text-white">
                        <h3 className="text-base font-extrabold tracking-tight">
                          {mod.key === "audio_quotes" ? "Voces Eternas & Fondos HD" : mod.title}
                        </h3>
                        <p className="text-xs text-slate-200 leading-relaxed line-clamp-2">
                          {mod.key === "audio_quotes"
                            ? "Frases originales de ídolos y galería de fondos de pantalla descargables"
                            : mod.subtitle}
                        </p>
                      </div>
                    )}
                  </div>
                </button>

                {/* Contenido expandido IN-PLACE dentro de la misma tarjeta */}
                {isExpanded && (
                  <div className="p-5 sm:p-6">
                    {mod.key === "quotes" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {JOURNALIST_QUOTES.map((q) => (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-bold text-[var(--text-primary)]">
                                  {q.author}
                                </div>
                                <div className="text-xs text-[var(--accent-gold)]">
                                  {q.handle} • {q.platform}
                                </div>
                              </div>
                              <span className="text-[11px] text-[var(--text-muted)]">{q.date}</span>
                            </div>
                            <blockquote className="text-sm italic text-[var(--text-secondary)] border-l-2 border-yellow-400 pl-3">
                              “{q.quote}”
                            </blockquote>
                            <a
                              href={q.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                            >
                              Ver publicación original <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}

                    {mod.key === "fixture" && (
                      <div className="space-y-4">
                        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] p-0.5 bg-black/20">
                          <button
                            onClick={() => setMatchTab("upcoming")}
                            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                              matchTab === "upcoming"
                                ? "bg-yellow-400 text-[#041024]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            Próximos
                          </button>
                          <button
                            onClick={() => setMatchTab("finished")}
                            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                              matchTab === "finished"
                                ? "bg-yellow-400 text-[#041024]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            Resultados
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {matches.map((m) => (
                            <div
                              key={m.id}
                              className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 space-y-2"
                            >
                              <div className="flex justify-between text-[11px]">
                                <span className="font-bold text-[var(--accent-gold)]">
                                  {m.competition}
                                </span>
                                <span className="text-[var(--text-muted)]">
                                  {m.dateLabel} • {m.timeLabel}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-sm font-extrabold text-[var(--text-primary)]">
                                <span>{m.homeTeam}</span>
                                {m.score ? (
                                  <span className="rounded-lg bg-yellow-400 px-2.5 py-0.5 text-xs font-black text-[#041024]">
                                    {m.score}
                                  </span>
                                ) : (
                                  <span className="text-xs text-[var(--text-muted)]">vs</span>
                                )}
                                <span>{m.awayTeam}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mod.key === "squad" && (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="text-xs font-bold text-[var(--accent-gold)]">
                            DT: {CURRENT_MANAGER.name}
                          </div>
                          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-black/20 p-0.5 self-start">
                            <button
                              onClick={() => setSquadTab("plantel")}
                              className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                                squadTab === "plantel"
                                  ? "bg-yellow-400 text-[#041024]"
                                  : "text-[var(--text-muted)]"
                              }`}
                            >
                              Plantel Actual ({SQUAD_PLAYERS.length})
                            </button>
                            <button
                              onClick={() => setSquadTab("mercado")}
                              className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                                squadTab === "mercado"
                                  ? "bg-yellow-400 text-[#041024]"
                                  : "text-[var(--text-muted)]"
                              }`}
                            >
                              Mercado de Pases ({liveTransfers.length})
                            </button>
                          </div>
                        </div>

                        {squadTab === "plantel" ? (
                          <>
                            <div className="flex flex-wrap gap-1.5">
                              {["Todos", "Arquero", "Defensor", "Volante", "Delantero"].map(
                                (pos) => (
                                  <button
                                    key={pos}
                                    onClick={() => setPosFilter(pos)}
                                    className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                                      posFilter === pos
                                        ? "bg-yellow-400 text-[#041024]"
                                        : "border border-[var(--border-subtle)] text-[var(--text-muted)]"
                                    }`}
                                  >
                                    {pos}
                                  </button>
                                )
                              )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                              {players.map((p) => (
                                <div
                                  key={p.id}
                                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-black/20 px-3.5 py-2.5"
                                >
                                  <div>
                                    <div className="text-xs font-bold text-[var(--text-primary)]">
                                      {p.name}
                                    </div>
                                    <div className="text-[11px] text-[var(--text-muted)]">
                                      {p.position} • {p.roleDetail}
                                    </div>
                                  </div>
                                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                                    {p.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {liveTransfers.map((tr) => (
                              <div
                                key={tr.id}
                                className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3.5 flex items-start justify-between gap-3"
                              >
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                                        tr.kind === "Alta"
                                          ? "bg-emerald-500/20 text-emerald-300"
                                          : tr.kind === "Baja"
                                          ? "bg-red-500/20 text-red-300"
                                          : "bg-yellow-400/20 text-yellow-300"
                                      }`}
                                    >
                                      {tr.kind}
                                    </span>
                                    <span className="text-sm font-extrabold text-[var(--text-primary)]">
                                      {tr.player}
                                    </span>
                                  </div>
                                  <p className="text-xs text-[var(--text-muted)] mt-1">
                                    {tr.detail}
                                  </p>
                                </div>
                                <span className="text-[10px] font-semibold text-[var(--accent-gold)] shrink-0">
                                  {tr.confirmed ? "Confirmado" : "En danza"}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {mod.key === "audio_quotes" && (
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <h4 className="text-sm font-extrabold text-[var(--accent-gold)] uppercase tracking-wider">
                            Voces Eternas (Audios Originales)
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {AUDIO_QUOTES.map((aq) => {
                              const isQuotePlaying = playingAudioQuoteId === aq.id;
                              const quoteEmbed = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
                                `${aq.speaker} ${aq.title} boca`
                              )}&autoplay=1`;

                              return (
                                <div
                                  key={aq.id}
                                  className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 space-y-3"
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <div className="text-sm font-bold text-[var(--text-primary)]">
                                        {aq.speaker} —{" "}
                                        <span className="text-[var(--accent-gold)]">{aq.title}</span>
                                      </div>
                                      <p className="text-xs text-[var(--text-muted)] italic mt-1">
                                        “{aq.transcript}”
                                      </p>
                                      <p className="text-[10px] text-[var(--accent-gold)] mt-1">
                                        {aq.sourceNote} • {aq.duration}
                                      </p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const nextId = isQuotePlaying ? null : aq.id;
                                          setPlayingAudioQuoteId(nextId);
                                          if (nextId) trackAnalyticsEvent("audio_play");
                                        }}
                                        className="boca-gold-gradient inline-flex shrink-0 items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-extrabold text-[#041024] cursor-pointer"
                                      >
                                        <Volume2 className="h-3.5 w-3.5" />
                                        {isQuotePlaying ? "Cerrar" : "Escuchar acá"}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => shareAudioToWhatsApp(aq)}
                                        className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                                        title="Compartir audio por WhatsApp"
                                      >
                                        <Share2 className="h-3.5 w-3.5" />
                                        WhatsApp
                                      </button>
                                    </div>
                                  </div>

                                  {isQuotePlaying && (
                                    <div className="space-y-1.5">
                                      {aq.audioUrl ? (
                                        <audio controls autoPlay className="w-full h-9">
                                          <source src={aq.audioUrl} type="audio/mpeg" />
                                        </audio>
                                      ) : (
                                        <div
                                          className="h-px w-px overflow-hidden opacity-0 pointer-events-none"
                                          aria-hidden="true"
                                        >
                                          <iframe
                                            src={quoteEmbed}
                                            title={aq.title}
                                            width="1"
                                            height="1"
                                            allow="autoplay; encrypted-media"
                                          />
                                        </div>
                                      )}
                                      {aq.youtubeUrl && (
                                        <div className="flex justify-end">
                                          <a
                                            href={aq.youtubeUrl}
                                            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-gold)] hover:underline"
                                          >
                                            Ver video en YouTube <ExternalLink className="h-3 w-3" />
                                          </a>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                          <h4 className="text-sm font-extrabold text-[var(--accent-gold)] uppercase tracking-wider">
                            Fondos de Pantalla HD
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {SAFE_MEDIA_REPOSITORY.map((item) => (
                              <div
                                key={item.id}
                                className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/20"
                              >
                                <div className="aspect-video w-full overflow-hidden">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={item.src}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                  />
                                </div>
                                <div className="flex items-center justify-between gap-2 p-3">
                                  <div>
                                    <p className="text-xs font-bold text-[var(--text-primary)]">
                                      {item.title}
                                    </p>
                                    <p className="text-[11px] text-[var(--text-muted)]">
                                      {item.category}
                                    </p>
                                  </div>
                                  <a
                                    href={item.src}
                                    download={`${item.id}.jpg`}
                                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-gold)] hover:bg-yellow-400 hover:text-[#041024]"
                                  >
                                    <Download className="h-3.5 w-3.5" /> HD
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
