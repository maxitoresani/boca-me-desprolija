"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Check,
  Database,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { MODULES } from "@/data/siteConfig";
import { AiIconPreset, useAppPreferences } from "@/components/ThemeProvider";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

type AdminTab = "config" | "sources" | "moderation" | "users" | "community" | "analytics";

interface SourceRow {
  id: string;
  name: string;
  platform: "Sitio Oficial" | "RSS" | "YouTube" | "X" | "Instagram" | "Radio/TV";
  urlOrHandle: string;
  active: boolean;
}

interface ModerationRow {
  id: string;
  kind: "Noticia" | "Cita X/IG" | "Audio Ídolo" | "Fondo";
  authorOrSpeaker: string;
  content: string;
  sourceUrl: string;
  status: "pending" | "approved" | "rejected";
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  tier: "Gratuito" | "Suscriptor" | "Donante Superior" | "Habilitado por Maxi";
  manualOverride: boolean;
}

interface MpPaymentRow {
  id: string;
  email: string;
  payerName: string;
  amount: number;
  type: "subscription" | "donation" | string;
  description?: string;
  status: string;
  createdAt: string;
}

function formatCountryLabel(code: string): string {
  const upper = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return code;
  const flag = String.fromCodePoint(
    ...upper.split("").map((c) => 127397 + c.charCodeAt(0))
  );
  try {
    const names = new Intl.DisplayNames(["es"], { type: "region" });
    const fullName = names.of(upper);
    return fullName ? `${flag} ${fullName} (${upper})` : `${flag} ${upper}`;
  } catch {
    return `${flag} ${upper}`;
  }
}

const INITIAL_SOURCES: SourceRow[] = [
  { id: "src1", name: "Sitio Oficial CABJ", platform: "Sitio Oficial", urlOrHandle: "https://www.bocajuniors.com.ar", active: true },
  { id: "src2", name: "Tato Aguilera", platform: "X", urlOrHandle: "@Tato_Aguilera", active: true },
  { id: "src3", name: "Augusto César", platform: "X", urlOrHandle: "@Augustocesar22", active: true },
  { id: "src4", name: "Cadena Xeneize", platform: "YouTube", urlOrHandle: "@CadenaXeneize", active: true },
  { id: "src5", name: "La Número 12", platform: "Instagram", urlOrHandle: "@lanumero12comar", active: true },
];

const INITIAL_MODERATION: ModerationRow[] = [
  {
    id: "mod1",
    kind: "Cita X/IG",
    authorOrSpeaker: "@Tato_Aguilera",
    content: "Boca cerró la práctica con fútbol en espacios reducidos en Ezeiza.",
    sourceUrl: "https://x.com",
    status: "pending",
  },
  {
    id: "mod2",
    kind: "Audio Ídolo",
    authorOrSpeaker: "Carlos Bianchi",
    content: "Frase original sobre la mística copera en La Bombonera.",
    sourceUrl: "https://youtube.com",
    status: "pending",
  },
  {
    id: "mod3",
    kind: "Fondo",
    authorOrSpeaker: "Comunidad",
    content: "La Bombonera iluminada previa de Libertadores (HD)",
    sourceUrl: "/images/bombonera-noche.jpg",
    status: "approved",
  },
];

const INITIAL_USERS: UserRow[] = [
  { id: "u1", name: "Maxi (Admin)", email: "maxi@bocamedesprolija.com", tier: "Habilitado por Maxi", manualOverride: true },
  { id: "u2", name: "Juan Román Hincha", email: "roman10@gmail.com", tier: "Suscriptor", manualOverride: false },
  { id: "u3", name: "Martín Palermo Fan", email: "titan9@gmail.com", tier: "Donante Superior", manualOverride: false },
  { id: "u4", name: "Visitante Demo", email: "hincha@gmail.com", tier: "Gratuito", manualOverride: false },
];

export function AdminDashboard() {
  const {
    enabledModules,
    toggleModule,
    aiIconPreset,
    setAiIconPreset,
    aiCustomImageUrl,
    setAiCustomImageUrl,
    nextMatchConfig,
    setNextMatchConfig,
    socialLinks,
    setSocialLinks,
    comingSoonMode,
    setComingSoonMode,
    spotifyPlaylistUrl,
    setSpotifyPlaylistUrl,
    communityPolls,
    setCommunityPolls,
    prodeMatches,
    setProdeMatches,
    vipEmails,
    setVipEmails,
    analyticsSummary,
  } = useAppPreferences();

  const [tab, setTab] = useState<AdminTab>("config");
  const [sources, setSources] = useState<SourceRow[]>(INITIAL_SOURCES);
  const [modQueue, setModQueue] = useState<ModerationRow[]>(INITIAL_MODERATION);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [mpPayments, setMpPayments] = useState<MpPaymentRow[]>([]);
  const [mpSyncLoading, setMpSyncLoading] = useState(false);
  const [mpSyncMsg, setMpSyncMsg] = useState<string | null>(null);
  const [hasMpToken, setHasMpToken] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);

  // Quick-add states
  const [newSourceName, setNewSourceName] = useState("");
  const [newSourcePlatform, setNewSourcePlatform] = useState<SourceRow["platform"]>("X");
  const [newSourceHandle, setNewSourceHandle] = useState("");

  const [newModKind, setNewModKind] = useState<ModerationRow["kind"]>("Cita X/IG");
  const [newModAuthor, setNewModAuthor] = useState("");
  const [newModContent, setNewModContent] = useState("");
  const [newModUrl, setNewModUrl] = useState("");

  // Curator agent state
  const [curatorFeedUrl, setCuratorFeedUrl] = useState("");
  const [curatorSourceName, setCuratorSourceName] = useState("");
  const [curatorStatus, setCuratorStatus] = useState<string | null>(null);
  const [curatorLoading, setCuratorLoading] = useState(false);
  const [matchSaveStatus, setMatchSaveStatus] = useState<string | null>(null);

  // Community: Polls, Prode & VIP emails
  const [vipEmailsInput, setVipEmailsInput] = useState("");
  const [vipSaveMsg, setVipSaveMsg] = useState<string | null>(null);
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptionsInput, setPollOptionsInput] = useState("");
  const [pollSubsOnly, setPollSubsOnly] = useState(false);
  const [pollAdminMsg, setPollAdminMsg] = useState<string | null>(null);
  const [prodeRival, setProdeRival] = useState("");
  const [prodeComp, setProdeComp] = useState("Liga Profesional");
  const [prodeDate, setProdeDate] = useState("");
  const [prodeScoreBoca, setProdeScoreBoca] = useState(2);
  const [prodeScoreRival, setProdeScoreRival] = useState(0);
  const [prodeAdminMsg, setProdeAdminMsg] = useState<string | null>(null);

  // Auth state (Supabase Google Sign-In when configured)
  const supabaseReady = isSupabaseConfigured();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "maxitoresani@gmail.com").toLowerCase();
  const isAdminSession = Boolean(userEmail && userEmail.toLowerCase() === adminEmail);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        setUserEmail(data.session?.user?.email ?? null);
        setAccessToken(data.session?.access_token ?? null);
      });
    }

    // Cargar fuentes y moderación reales desde Supabase si hay datos
    fetch("/api/site-data")
      .then((r) => r.json())
      .then((data: {
        connected?: boolean;
        sources?: Array<{ id: string; name: string; platform: SourceRow["platform"]; url_or_handle: string; is_active: boolean }>;
        curatedItems?: Array<{ id: string; item_type: string; author_or_source: string; body: string; source_url: string; status: ModerationRow["status"] }>;
      }) => {
        if (data.connected && data.sources && data.sources.length > 0) {
          setSources(
            data.sources.map((s) => ({
              id: s.id,
              name: s.name,
              platform: s.platform,
              urlOrHandle: s.url_or_handle,
              active: s.is_active,
            }))
          );
        }
        if (data.connected && data.curatedItems && data.curatedItems.length > 0) {
          setModQueue(
            data.curatedItems.map((c) => ({
              id: c.id,
              kind: c.item_type === "news" ? "Noticia" : "Cita X/IG",
              authorOrSpeaker: c.author_or_source,
              content: c.body,
              sourceUrl: c.source_url,
              status: c.status,
            }))
          );
        }
      })
      .catch(() => {
        // fallback local
      });
  }, []);

  useEffect(() => {
    if (!accessToken) return;
    setUsersLoading(true);
    fetch("/api/admin/manage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ action: "list_users_and_payments", payload: {} }),
    })
      .then((r) => r.json())
      .then(
        (data: {
          ok?: boolean;
          users?: Array<{
            id: string;
            email?: string;
            full_name?: string;
            is_subscriber?: boolean;
          }>;
          mpPayments?: MpPaymentRow[];
          vipEmails?: string[];
          hasMpToken?: boolean;
        }) => {
          if (data.ok) {
            setHasMpToken(Boolean(data.hasMpToken));
            if (Array.isArray(data.mpPayments)) setMpPayments(data.mpPayments);
            if (Array.isArray(data.vipEmails)) setVipEmails(data.vipEmails);
            if (Array.isArray(data.users)) {
              const vips = new Set((data.vipEmails ?? []).map((e) => e.toLowerCase()));
              setUsers(
                data.users.map((u) => {
                  const mail = (u.email || "").toLowerCase();
                  const active = Boolean(u.is_subscriber) || vips.has(mail);
                  return {
                    id: u.id,
                    name: u.full_name || mail.split("@")[0] || "Hincha Xeneize",
                    email: u.email || "Sin email",
                    tier: active ? "Suscriptor" : "Gratuito",
                    manualOverride: active,
                  };
                })
              );
            }
          }
        }
      )
      .catch(() => {
        // ignore
      })
      .finally(() => setUsersLoading(false));
  }, [accessToken, setVipEmails]);

  const handleGoogleLogin = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/admin` },
    });
  };

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
  };

  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSourceName.trim() || !newSourceHandle.trim()) return;
    const tempId = `src-${Date.now()}`;
    const newRow: SourceRow = {
      id: tempId,
      name: newSourceName.trim(),
      platform: newSourcePlatform,
      urlOrHandle: newSourceHandle.trim(),
      active: true,
    };
    setSources((prev) => [newRow, ...prev]);
    setNewSourceName("");
    setNewSourceHandle("");

    if (supabaseReady && accessToken) {
      const res = await fetch("/api/admin/manage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          action: "add_source",
          payload: {
            name: newRow.name,
            platform: newRow.platform,
            url_or_handle: newRow.urlOrHandle,
            is_active: true,
          },
        }),
      });
      const json = (await res.json()) as { ok?: boolean; data?: { id: string } };
      if (json.ok && json.data?.id) {
        setSources((prev) => prev.map((s) => (s.id === tempId ? { ...s, id: json.data!.id } : s)));
      }
    }
  };

  const handleAddModItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModAuthor.trim() || !newModContent.trim()) return;
    const tempId = `mod-${Date.now()}`;
    const item: ModerationRow = {
      id: tempId,
      kind: newModKind,
      authorOrSpeaker: newModAuthor.trim(),
      content: newModContent.trim(),
      sourceUrl: newModUrl.trim() || "https://bocajuniors.com.ar",
      status: "approved",
    };
    setModQueue((prev) => [item, ...prev]);
    setNewModAuthor("");
    setNewModContent("");
    setNewModUrl("");

    if (supabaseReady && accessToken && (item.kind === "Noticia" || item.kind === "Cita X/IG")) {
      const res = await fetch("/api/admin/manage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          action: "add_curated",
          payload: {
            item_type: item.kind === "Noticia" ? "news" : "quote",
            body: item.content,
            author_or_source: item.authorOrSpeaker,
            source_url: item.sourceUrl,
            status: "approved",
          },
        }),
      });
      const json = (await res.json()) as { ok?: boolean; data?: { id: string } };
      if (json.ok && json.data?.id) {
        setModQueue((prev) => prev.map((m) => (m.id === tempId ? { ...m, id: json.data!.id } : m)));
      }
    }
  };

  const handleRunCurator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!curatorFeedUrl.trim() || curatorLoading) return;
    setCuratorLoading(true);
    setCuratorStatus(null);
    try {
      const res = await fetch("/api/curator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feedUrl: curatorFeedUrl.trim(),
          sourceName: curatorSourceName.trim() || "Fuente RSS/YouTube",
        }),
      });
      const data = (await res.json()) as {
        count?: number;
        items?: ModerationRow[];
        error?: string;
      };
      if (!res.ok || !data.items) {
        setCuratorStatus(data.error || "No se pudieron traer ítems.");
      } else {
        setModQueue((prev) => [...data.items!, ...prev]);
        setCuratorStatus(`Se agregaron ${data.count ?? data.items.length} ítems pendientes.`);
        setCuratorFeedUrl("");
        setCuratorSourceName("");
      }
    } catch {
      setCuratorStatus("Error de red al ejecutar el agente curador.");
    } finally {
      setCuratorLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Top Bar */}
      {supabaseReady && !isAdminSession && (
        <div className="rounded-2xl border border-yellow-400/45 bg-yellow-400/15 px-4 py-3 text-xs font-semibold text-[var(--accent-gold)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span>
            Para guardar cambios reales en Supabase desde `/admin`, iniciá sesión con tu cuenta
            autorizada ({adminEmail}).
          </span>
          <button
            onClick={handleGoogleLogin}
            className="boca-gold-gradient rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#041024] cursor-pointer shrink-0"
          >
            Ingresar con Google
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[var(--border-subtle)] boca-glass p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl boca-gold-gradient text-[#041024] shadow">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">
              Panel de Supervisión — Maxi
            </h1>
            <p className="text-xs text-[var(--text-muted)]">
              Control total de módulos, fuentes aprobadas, citas, audios, fondos y socios.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={async () => {
              const nextVal = !comingSoonMode;
              setComingSoonMode(nextVal);
              if (supabaseReady && accessToken) {
                await fetch("/api/admin/manage", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`,
                  },
                  body: JSON.stringify({
                    action: "save_settings",
                    payload: { modules_config: { comingSoonMode: nextVal } },
                  }),
                });
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold cursor-pointer border ${
              comingSoonMode
                ? "bg-yellow-400/20 text-[var(--accent-gold)] border-yellow-400/40"
                : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
            }`}
            title="Alternar entre pantalla Próximamente y Web Completa"
          >
            {comingSoonMode ? "Modo: Próximamente (Anuncio)" : "Modo: Web Pública Activa"}
          </button>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
              supabaseReady
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : "bg-yellow-400/15 text-[var(--accent-gold)] border border-yellow-400/30"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {supabaseReady ? "Supabase Conectado" : "Modo Preview Local"}
          </span>

          {supabaseReady &&
            (userEmail ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-yellow-400 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Salir ({userEmail})
              </button>
            ) : (
              <button
                onClick={handleGoogleLogin}
                className="boca-gold-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                Ingresar con Google
              </button>
            ))}

          <Link
            href="/?preview=1"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-yellow-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Ver sitio completo
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "config", label: "Módulos & Asistente IA", icon: SlidersHorizontal },
          { id: "sources", label: "Fuentes Aprobadas", icon: ShieldCheck },
          { id: "moderation", label: "Bandeja de Moderación & Carga", icon: Volume2 },
          { id: "community", label: "Encuestas & Prode", icon: BarChart3 },
          { id: "analytics", label: "Analíticas", icon: TrendingUp },
          { id: "users", label: "Usuarios & Socios", icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as AdminTab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                tab === item.id
                  ? "boca-gold-gradient text-[#041024] shadow"
                  : "border border-[var(--border-subtle)] boca-glass text-[var(--text-secondary)] hover:border-yellow-400"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONFIG & IA ICON */}
      {tab === "config" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              Módulos Activos
            </h2>
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {MODULES.map((m) => (
                <div
                  key={m.key}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-black/20 px-4 py-2.5"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{m.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{m.category}</div>
                  </div>
                  <button
                    onClick={() => toggleModule(m.key)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition ${
                      enabledModules[m.key] ? "bg-yellow-400" : "bg-slate-600"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-[#041024] transition ${
                        enabledModules[m.key] ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              Ícono Flotante del Asistente IA
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Elegí el ícono que ven los visitantes abajo a la derecha (Mono Bostero, Chucky Bostero
              o imagen propia).
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "mono-bostero", label: "Mono Bostero", emoji: "🐵" },
                { id: "chucky-bostero", label: "Chucky Bostero", emoji: "😈" },
                { id: "bot-azul-oro", label: "Bot Clásico", emoji: "🤖" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setAiIconPreset(opt.id as AiIconPreset)}
                  className={`rounded-2xl border p-3 text-center text-xs font-bold cursor-pointer ${
                    aiIconPreset === opt.id
                      ? "border-yellow-400 bg-yellow-400/20 text-[var(--accent-gold)]"
                      : "border-[var(--border-subtle)] bg-black/20 text-[var(--text-secondary)]"
                  }`}
                >
                  <div className="text-2xl mb-1">{opt.emoji}</div>
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-[var(--text-primary)]">
                O URL de imagen personalizada (Chucky / Mono / Escudo):
              </label>
              <input
                type="url"
                value={aiCustomImageUrl}
                onChange={(e) => {
                  setAiCustomImageUrl(e.target.value);
                  if (e.target.value.trim()) setAiIconPreset("custom");
                }}
                placeholder="https://..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3.5 py-2 text-xs text-[var(--text-primary)]"
              />
            </div>

            {/* Configurar Próximo Partido & Cuenta Regresiva */}
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[var(--accent-gold)] uppercase tracking-wider">
                  Próximo Partido & Cuenta Regresiva
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setNextMatchConfig({
                      ...nextMatchConfig,
                      confirmed: !nextMatchConfig.confirmed,
                    })
                  }
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
                    nextMatchConfig.confirmed
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-slate-600/40 text-slate-200"
                  }`}
                >
                  {nextMatchConfig.confirmed ? "Fecha Confirmada" : "Sin Fecha Confirmada"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={nextMatchConfig.rival}
                  onChange={(e) =>
                    setNextMatchConfig({ ...nextMatchConfig, rival: e.target.value })
                  }
                  placeholder="Rival"
                  className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
                />
                <input
                  type="text"
                  value={nextMatchConfig.competition}
                  onChange={(e) =>
                    setNextMatchConfig({ ...nextMatchConfig, competition: e.target.value })
                  }
                  placeholder="Torneo"
                  className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
                />
              </div>

              <input
                type="datetime-local"
                value={nextMatchConfig.isoDate ? nextMatchConfig.isoDate.slice(0, 16) : ""}
                onChange={(e) =>
                  setNextMatchConfig({
                    ...nextMatchConfig,
                    confirmed: Boolean(e.target.value),
                    isoDate: e.target.value ? `${e.target.value}:00-03:00` : "",
                  })
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={nextMatchConfig.stadium}
                  onChange={(e) =>
                    setNextMatchConfig({ ...nextMatchConfig, stadium: e.target.value })
                  }
                  placeholder="Estadio (ej: La Bombonera)"
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  onClick={async () => {
                    setMatchSaveStatus(null);
                    if (!supabaseReady || !accessToken) {
                      setMatchSaveStatus("Guardado local. Iniciá sesión con Google arriba para publicarlo en la web.");
                      return;
                    }
                    const res = await fetch("/api/admin/manage", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                      },
                      body: JSON.stringify({
                        action: "save_settings",
                        payload: { modules_config: { nextMatch: nextMatchConfig } },
                      }),
                    });
                    if (res.ok) {
                      setMatchSaveStatus("✅ Partido guardado y publicado en la cuenta regresiva.");
                    } else {
                      setMatchSaveStatus("⚠️ Error al guardar (verificá tu sesión de Google).");
                    }
                  }}
                  className="boca-gold-gradient rounded-xl px-3 py-1.5 text-[11px] font-extrabold text-[#041024] cursor-pointer shrink-0"
                >
                  Guardar Partido
                </button>
              </div>
              {matchSaveStatus && (
                <p className="text-[11px] font-semibold text-emerald-300">{matchSaveStatus}</p>
              )}
            </div>

            {/* Redes Sociales del Proyecto */}
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-extrabold text-[var(--accent-gold)] uppercase tracking-wider">
                Redes del Proyecto (Instagram & X)
              </div>
              <input
                type="url"
                value={socialLinks.instagram}
                onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
                placeholder="https://www.instagram.com/bocadesprolija/"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <input
                type="url"
                value={socialLinks.x}
                onChange={(e) => setSocialLinks({ ...socialLinks, x: e.target.value })}
                placeholder="https://x.com/BocaDesprolija"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <input
                type="email"
                value={socialLinks.email || "bocamedesprolija@gmail.com"}
                onChange={(e) => setSocialLinks({ ...socialLinks, email: e.target.value })}
                placeholder="bocamedesprolija@gmail.com"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>

            {/* Playlist de Spotify */}
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-extrabold text-[var(--accent-gold)] uppercase tracking-wider">
                Playlist de Spotify (Música La 12)
              </div>
              <input
                type="url"
                value={spotifyPlaylistUrl}
                onChange={(e) => setSpotifyPlaylistUrl(e.target.value)}
                placeholder="https://open.spotify.com/playlist/..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>

            {!supabaseReady && (
              <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 text-xs text-[var(--text-secondary)] space-y-1">
                <strong className="text-[var(--accent-gold)]">Para conectar Supabase ($0):</strong>
                <p>
                  1. Creá un proyecto gratis en Supabase y ejecutá{" "}
                  <code className="text-yellow-300">supabase/schema.sql</code>.
                </p>
                <p>
                  2. Copiá <code className="text-yellow-300">.env.example</code> a{" "}
                  <code className="text-yellow-300">.env.local</code> con tus claves y activá Google
                  Auth.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: APPROVED SOURCES */}
      {tab === "sources" && (
        <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            Fuentes Aprobadas (Sitios, RSS, YouTube, X, Instagram)
          </h2>

          <form onSubmit={handleAddSource} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input
              type="text"
              value={newSourceName}
              onChange={(e) => setNewSourceName(e.target.value)}
              placeholder="Nombre (ej. Planeta Boca)"
              className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
            />
            <select
              value={newSourcePlatform}
              onChange={(e) => setNewSourcePlatform(e.target.value as SourceRow["platform"])}
              className="rounded-xl border border-[var(--border-subtle)] bg-[#071936] px-3 py-2 text-xs text-white"
            >
              <option value="X">X (Twitter)</option>
              <option value="Instagram">Instagram</option>
              <option value="YouTube">YouTube</option>
              <option value="RSS">RSS / Web</option>
              <option value="Sitio Oficial">Sitio Oficial</option>
              <option value="Radio/TV">Radio / TV</option>
            </select>
            <input
              type="text"
              value={newSourceHandle}
              onChange={(e) => setNewSourceHandle(e.target.value)}
              placeholder="@usuario o URL"
              className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
            />
            <button
              type="submit"
              className="boca-gold-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Agregar fuente
            </button>
          </form>

          <div className="space-y-2">
            {sources.map((src) => (
              <div
                key={src.id}
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3"
              >
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{src.name}</div>
                  <div className="text-xs text-[var(--accent-gold)]">
                    {src.platform} • {src.urlOrHandle}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setSources((prev) =>
                        prev.map((s) => (s.id === src.id ? { ...s, active: !s.active } : s))
                      )
                    }
                    className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                      src.active
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-600/30 text-slate-300"
                    }`}
                  >
                    {src.active ? "Activa" : "Pausada"}
                  </button>
                  <button
                    onClick={() => setSources((prev) => prev.filter((s) => s.id !== src.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-red-400 cursor-pointer"
                    aria-label="Eliminar fuente"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MODERATION & QUICK PUBLISH */}
      {tab === "moderation" && (
        <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            Bandeja de Moderación & Carga Rápida (X, Instagram, Audios, Fondos)
          </h2>

          {/* Agente Curador RSS / YouTube ($0) */}
          <form
            onSubmit={handleRunCurator}
            className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 space-y-2.5"
          >
            <div className="text-xs font-extrabold text-[var(--accent-gold)]">
              Agente Curador Automático ($0 — RSS / Feed de YouTube)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input
                type="text"
                value={curatorSourceName}
                onChange={(e) => setCuratorSourceName(e.target.value)}
                placeholder="Nombre de la fuente"
                className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <input
                type="url"
                value={curatorFeedUrl}
                onChange={(e) => setCuratorFeedUrl(e.target.value)}
                placeholder="URL del RSS o feed XML de YouTube"
                className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <button
                type="submit"
                disabled={curatorLoading}
                className="boca-gold-gradient rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] disabled:opacity-50 cursor-pointer"
              >
                {curatorLoading ? "Leyendo..." : "Traer pendientes"}
              </button>
            </div>
            {curatorStatus && (
              <p className="text-[11px] font-semibold text-yellow-200">{curatorStatus}</p>
            )}
          </form>

          <form onSubmit={handleAddModItem} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            <select
              value={newModKind}
              onChange={(e) => setNewModKind(e.target.value as ModerationRow["kind"])}
              className="rounded-xl border border-[var(--border-subtle)] bg-[#071936] px-3 py-2 text-xs text-white"
            >
              <option value="Cita X/IG">Cita X / IG</option>
              <option value="Noticia">Noticia</option>
              <option value="Audio Ídolo">Audio Ídolo</option>
              <option value="Fondo">Fondo de pantalla</option>
            </select>
            <input
              type="text"
              value={newModAuthor}
              onChange={(e) => setNewModAuthor(e.target.value)}
              placeholder="Autor / Ídolo"
              className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
            />
            <input
              type="text"
              value={newModContent}
              onChange={(e) => setNewModContent(e.target.value)}
              placeholder="Cita textual o título"
              className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
            />
            <button
              type="submit"
              className="boca-gold-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Publicar
            </button>
          </form>

          <div className="space-y-2.5">
            {modQueue.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="rounded-full bg-yellow-400/20 px-2 py-0.5 font-bold text-[var(--accent-gold)]">
                      {item.kind}
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {item.authorOrSpeaker}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">{item.content}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      item.status === "approved"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : item.status === "rejected"
                        ? "bg-red-500/20 text-red-300"
                        : "bg-yellow-400/20 text-yellow-300"
                    }`}
                  >
                    {item.status === "approved"
                      ? "Aprobado"
                      : item.status === "rejected"
                      ? "Rechazado"
                      : "Pendiente"}
                  </span>
                  <button
                    onClick={() =>
                      setModQueue((prev) =>
                        prev.map((m) => (m.id === item.id ? { ...m, status: "approved" } : m))
                      )
                    }
                    className="rounded-lg bg-emerald-500/20 p-1.5 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                    title="Aprobar"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      setModQueue((prev) =>
                        prev.map((m) => (m.id === item.id ? { ...m, status: "rejected" } : m))
                      )
                    }
                    className="rounded-lg bg-red-500/20 p-1.5 text-red-300 hover:bg-red-500/30 cursor-pointer"
                    title="Rechazar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: USERS, MERCADO PAGO & MANUAL OVERRIDE */}
      {tab === "users" && (
        <div className="space-y-6">
          {/* Cobros de Mercado Pago */}
          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[var(--accent-gold)]">
                  Cobros de Mercado Pago (Suscripciones y Donaciones)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Acá ves quién pagó, su correo, el monto y si fue Suscripción (\$18.000) o Donación.
                </p>
              </div>
              <button
                type="button"
                disabled={mpSyncLoading || !accessToken}
                onClick={async () => {
                  if (!accessToken) return;
                  setMpSyncLoading(true);
                  setMpSyncMsg(null);
                  try {
                    const res = await fetch("/api/admin/manage", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                      },
                      body: JSON.stringify({ action: "sync_mercadopago_payments", payload: {} }),
                    });
                    const data = (await res.json()) as {
                      ok?: boolean;
                      error?: string;
                      mpPayments?: MpPaymentRow[];
                      vipEmails?: string[];
                      syncedCount?: number;
                    };
                    if (!res.ok) {
                      setMpSyncMsg(`⚠️ ${data.error || "No se pudo sincronizar."}`);
                    } else {
                      if (data.mpPayments) setMpPayments(data.mpPayments);
                      if (data.vipEmails) setVipEmails(data.vipEmails);
                      setMpSyncMsg(`✅ Sincronizado (${data.syncedCount ?? 0} cobros aprobados).`);
                    }
                  } catch {
                    setMpSyncMsg("⚠️ Error de conexión al consultar Mercado Pago.");
                  } finally {
                    setMpSyncLoading(false);
                  }
                }}
                className="boca-gold-gradient rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer disabled:opacity-50"
              >
                {mpSyncLoading ? "Consultando MP..." : "🔄 Sincronizar Mercado Pago"}
              </button>
            </div>

            {mpSyncMsg && (
              <div className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-3 py-2 text-xs text-yellow-200">
                {mpSyncMsg}
              </div>
            )}

            {!hasMpToken && mpPayments.length === 0 && (
              <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-xs text-[var(--text-muted)]">
                Todavía no hay cobros guardados en el panel. Si querés que el botón{" "}
                <strong className="text-[var(--text-primary)]">Sincronizar Mercado Pago</strong> traiga tus cobros automáticamente, agregá{" "}
                <code className="text-yellow-300">MERCADOPAGO_ACCESS_TOKEN</code> en Vercel.
              </div>
            )}

            {mpPayments.length > 0 && (
              <div className="space-y-2">
                {mpPayments.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-black/25 px-4 py-3 text-xs"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[var(--text-primary)]">{p.payerName}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            p.type === "subscription" || p.amount >= 18000
                              ? "bg-yellow-400/20 text-[var(--accent-gold)] border border-yellow-400/40"
                              : "bg-sky-500/20 text-sky-300 border border-sky-400/30"
                          }`}
                        >
                          {p.type === "subscription" || p.amount >= 18000 ? "Suscripción" : "Donación"}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {p.email} • {new Date(p.createdAt).toLocaleString("es-AR")}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-black text-emerald-400">
                      \${p.amount.toLocaleString("es-AR")} ARS
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Usuarios reales registrados con Google en Supabase */}
          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-6 space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                Usuarios Registrados en la Web ({users.length})
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Habilitá o quitá acceso total con un clic a cualquier hincha que haya iniciado sesión con Google.
              </p>
            </div>

            {usersLoading ? (
              <p className="text-xs text-[var(--text-muted)]">Cargando usuarios desde Supabase...</p>
            ) : users.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Todavía no hay usuarios registrados con Google en la tabla <code>profiles</code> (además de los VIP manuales de abajo).
              </p>
            ) : (
              <div className="space-y-2">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">{u.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {u.email} • <span className="text-[var(--accent-gold)]">{u.tier}</span>
                      </div>
                    </div>

                    <button
                      onClick={async () => {
                        const enable = !u.manualOverride;
                        setUsers((prev) =>
                          prev.map((row) =>
                            row.id === u.id
                              ? {
                                  ...row,
                                  manualOverride: enable,
                                  tier: enable ? "Habilitado por Maxi" : "Gratuito",
                                }
                              : row
                          )
                        );
                        if (accessToken) {
                          await fetch("/api/admin/manage", {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: `Bearer ${accessToken}`,
                            },
                            body: JSON.stringify({
                              action: "toggle_user_subscriber",
                              payload: { userId: u.id, email: u.email, enable },
                            }),
                          });
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                        u.manualOverride
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                          : "border border-yellow-400/40 bg-yellow-400/10 text-[var(--accent-gold)]"
                      }`}
                    >
                      <UserCheck className="h-4 w-4" />
                      {u.manualOverride ? "Acceso Total Activo" : "Habilitar Acceso Total"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Accesos VIP / Cercanos */}
          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-3">
            <div className="text-sm font-extrabold text-[var(--accent-gold)]">
              Cercanos Habilitados (Suscriptores VIP)
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Agregá los emails de Google de tus amigos/familia (separados por coma) o compartiles el link VIP directo:{" "}
              <code className="text-yellow-300">https://www.bocamedesprolija.com.ar/?preview=1&amp;vip=boca12</code>
            </p>
            <textarea
              rows={2}
              value={vipEmailsInput || vipEmails.join(", ")}
              onChange={(e) => setVipEmailsInput(e.target.value)}
              placeholder="amigo1@gmail.com, amigo2@gmail.com"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
            />
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={async () => {
                  const list = (vipEmailsInput || vipEmails.join(", "))
                    .split(",")
                    .map((s) => s.trim().toLowerCase())
                    .filter(Boolean);
                  setVipEmails(list);
                  if (supabaseReady && accessToken) {
                    const res = await fetch("/api/admin/manage", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                      },
                      body: JSON.stringify({
                        action: "save_settings",
                        payload: { modules_config: { vipEmails: list } },
                      }),
                    });
                    setVipSaveMsg(res.ok ? "✅ Cercanos guardados en Supabase." : "⚠️ Error al guardar.");
                  }
                }}
                className="boca-gold-gradient rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                Guardar Cercanos VIP
              </button>
              {vipSaveMsg && <span className="text-[11px] font-semibold text-emerald-300">{vipSaveMsg}</span>}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ENCUESTAS & PRODE */}
      {tab === "community" && (
        <div className="space-y-6">
          {/* Crear & Cerrar Encuesta Real */}
          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-3">
            <div className="text-sm font-extrabold text-[var(--accent-gold)]">
              Encuestas Reales (Web + Telegram)
            </div>
              <input
                type="text"
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="Pregunta (ej: ¿Quién tiene que ser el 9 titular?)"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={pollOptionsInput}
                onChange={(e) => setPollOptionsInput(e.target.value)}
                placeholder="Opciones separadas por coma (ej: Merentiel, Cavani, Giménez)"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pollSubsOnly}
                    onChange={(e) => setPollSubsOnly(e.target.checked)}
                  />
                  Solo suscriptores
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!pollQuestion.trim() || !pollOptionsInput.trim() || !accessToken) return;
                      const res = await fetch("/api/admin/manage", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${accessToken}`,
                        },
                        body: JSON.stringify({
                          action: "create_poll",
                          payload: {
                            question: pollQuestion,
                            options: pollOptionsInput.split(","),
                            subscribersOnly: pollSubsOnly,
                          },
                        }),
                      });
                      const json = (await res.json()) as { ok?: boolean; polls?: typeof communityPolls };
                      if (json.ok && json.polls) {
                        setCommunityPolls(json.polls);
                        setPollQuestion("");
                        setPollOptionsInput("");
                        setPollAdminMsg("✅ Encuesta publicada en la web.");
                      }
                    }}
                    className="boca-gold-gradient rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#041024] cursor-pointer"
                  >
                    Publicar Encuesta
                  </button>
                  {communityPolls[0] && !communityPolls[0].closed && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!accessToken) return;
                        const res = await fetch("/api/admin/manage", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${accessToken}`,
                          },
                          body: JSON.stringify({
                            action: "close_poll",
                            payload: { pollId: communityPolls[0].id },
                          }),
                        });
                        const json = (await res.json()) as { ok?: boolean; polls?: typeof communityPolls };
                        if (json.ok && json.polls) {
                          setCommunityPolls(json.polls);
                          setPollAdminMsg("✅ Encuesta cerrada y resumen enviado a tu Telegram.");
                        }
                      }}
                      className="rounded-xl border border-yellow-400/40 px-3 py-1.5 text-xs font-bold text-[var(--accent-gold)] cursor-pointer"
                    >
                      Cerrar Actual
                    </button>
                  )}
                </div>
              </div>
              {pollAdminMsg && <p className="text-[11px] font-semibold text-emerald-300">{pollAdminMsg}</p>}
            </div>

          {/* Prode Xeneize Admin */}
          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-4">
            <div className="text-sm font-extrabold text-[var(--accent-gold)]">
              Prode Xeneize — Abrir Partido y Cargar Resultado Final
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input
                type="text"
                value={prodeRival}
                onChange={(e) => setProdeRival(e.target.value)}
                placeholder="Rival (ej: Racing)"
                className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={prodeComp}
                onChange={(e) => setProdeComp(e.target.value)}
                placeholder="Torneo"
                className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <input
                type="datetime-local"
                value={prodeDate}
                onChange={(e) => setProdeDate(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-black/25 px-3 py-2 text-xs text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!prodeRival.trim() || !accessToken) return;
                  const res = await fetch("/api/admin/manage", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                      action: "create_prode_match",
                      payload: {
                        rival: prodeRival,
                        competition: prodeComp,
                        isoDate: prodeDate ? `${prodeDate}:00-03:00` : "",
                      },
                    }),
                  });
                  const json = (await res.json()) as { ok?: boolean; prodeMatches?: typeof prodeMatches };
                  if (json.ok && json.prodeMatches) {
                    setProdeMatches(json.prodeMatches);
                    setProdeRival("");
                    setProdeAdminMsg("✅ Partido abierto en el Prode Xeneize.");
                  }
                }}
                className="boca-gold-gradient rounded-xl px-3 py-2 text-xs font-extrabold text-[#041024] cursor-pointer"
              >
                Abrir Partido Prode
              </button>
            </div>

            {prodeMatches[0] && prodeMatches[0].status === "open" && (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-3 text-xs">
                <span className="font-bold text-[var(--text-primary)]">
                  Cerrar y puntuar: Boca vs. {prodeMatches[0].rival} ({prodeMatches[0].predictions.length} jugadas)
                </span>
                <input
                  type="number"
                  min={0}
                  value={prodeScoreBoca}
                  onChange={(e) => setProdeScoreBoca(Number(e.target.value))}
                  className="w-12 rounded-lg border border-[var(--border-subtle)] bg-black/30 px-2 py-1 text-center font-bold"
                />
                <span>-</span>
                <input
                  type="number"
                  min={0}
                  value={prodeScoreRival}
                  onChange={(e) => setProdeScoreRival(Number(e.target.value))}
                  className="w-12 rounded-lg border border-[var(--border-subtle)] bg-black/30 px-2 py-1 text-center font-bold"
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (!accessToken) return;
                    const res = await fetch("/api/admin/manage", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                      },
                      body: JSON.stringify({
                        action: "score_prode_match",
                        payload: {
                          matchId: prodeMatches[0].id,
                          realBocaGoals: prodeScoreBoca,
                          realRivalGoals: prodeScoreRival,
                        },
                      }),
                    });
                    const json = (await res.json()) as { ok?: boolean; prodeMatches?: typeof prodeMatches };
                    if (json.ok && json.prodeMatches) {
                      setProdeMatches(json.prodeMatches);
                      setProdeAdminMsg("✅ Puntos del Prode calculados y tabla actualizada.");
                    }
                  }}
                  className="rounded-xl bg-emerald-500/20 border border-emerald-500/35 px-3 py-1 font-bold text-emerald-300 cursor-pointer"
                >
                  Calcular Puntos
                </button>
              </div>
            )}
            {prodeAdminMsg && <p className="text-[11px] font-semibold text-emerald-300">{prodeAdminMsg}</p>}
          </div>
        </div>
      )}

      {/* TAB 6: ANALÍTICAS DE VISITANTES */}
      {tab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Visitas Totales</div>
              <div className="mt-1 font-mono text-2xl font-black text-[var(--accent-gold)]">
                {analyticsSummary?.totalViews ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Visitas Hoy</div>
              <div className="mt-1 font-mono text-2xl font-black text-[var(--text-primary)]">
                {analyticsSummary?.dailyViews?.[new Date().toISOString().slice(0, 10)] ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Celular / PC</div>
              <div className="mt-1 font-mono text-lg font-extrabold text-[var(--text-primary)]">
                {analyticsSummary?.devices?.mobile ?? 0} 📱 / {analyticsSummary?.devices?.desktop ?? 0} 💻
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Audios a WhatsApp</div>
              <div className="mt-1 font-mono text-2xl font-black text-emerald-400">
                {analyticsSummary?.events?.whatsappAudioShare ?? 0}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Preguntas Bot IA</div>
              <div className="mt-1 font-mono text-xl font-black text-sky-300">
                {analyticsSummary?.events?.aiQuestions ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Clics en Colaborar</div>
              <div className="mt-1 font-mono text-xl font-black text-[var(--accent-gold)]">
                {analyticsSummary?.events?.supportClicks ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Votos Encuestas</div>
              <div className="mt-1 font-mono text-xl font-black text-emerald-300">
                {analyticsSummary?.events?.pollVotes ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Jugadas Trivia</div>
              <div className="mt-1 font-mono text-xl font-black text-yellow-300">
                {analyticsSummary?.events?.triviaPlays ?? 0}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] boca-glass p-4">
              <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase">Audios / Música</div>
              <div className="mt-1 font-mono text-xl font-black text-amber-300">
                {analyticsSummary?.events?.audioPlays ?? 0}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-3">
              <div className="text-sm font-extrabold text-[var(--accent-gold)]">
                Países desde donde ingresan
              </div>
              {Object.keys(analyticsSummary?.countries ?? {}).length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  Todavía no hay visitas registradas desde que se activó el medidor.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {Object.entries(analyticsSummary?.countries ?? {})
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 10)
                    .map(([country, count]) => (
                      <div
                        key={country}
                        className="flex items-center justify-between rounded-xl bg-black/25 px-3 py-2 text-xs"
                      >
                        <span className="font-bold text-[var(--text-primary)]">
                          {formatCountryLabel(country)}
                        </span>
                        <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                          {count} visitas
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-3">
              <div className="text-sm font-extrabold text-[var(--accent-gold)]">
                De dónde vienen (Origen del tráfico)
              </div>
              {Object.keys(analyticsSummary?.sources ?? {}).length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  Aún sin datos de origen. Apenas entren desde X, Instagram o WhatsApp los vas a ver acá.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {Object.entries(analyticsSummary?.sources ?? {})
                    .sort((a, b) => b[1] - a[1])
                    .map(([src, count]) => (
                      <div
                        key={src}
                        className="flex items-center justify-between rounded-xl bg-black/25 px-3 py-2 text-xs"
                      >
                        <span className="font-bold text-[var(--text-primary)]">{src}</span>
                        <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                          {count} visitas
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border-subtle)] boca-glass p-5 space-y-3">
            <div className="text-sm font-extrabold text-[var(--accent-gold)]">
              Visitas de los últimos 7 días
            </div>
            {Object.keys(analyticsSummary?.dailyViews ?? {}).length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">Sin datos diarios todavía.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {Object.entries(analyticsSummary?.dailyViews ?? {})
                  .sort((a, b) => b[0].localeCompare(a[0]))
                  .slice(0, 7)
                  .map(([day, count]) => (
                    <div
                      key={day}
                      className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-center"
                    >
                      <div className="text-[10px] text-[var(--text-muted)]">{day}</div>
                      <div className="mt-0.5 font-mono text-sm font-black text-[var(--accent-gold)]">
                        {count}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
