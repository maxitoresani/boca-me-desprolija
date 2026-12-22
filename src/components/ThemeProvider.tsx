"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SOCIAL_LINKS, MODULES, ModuleKey, ThemeId } from "@/data/siteConfig";
import {
  CommunityPoll,
  CommunityRankings,
  DEFAULT_POLL,
  DEFAULT_RANKINGS,
  ProdeMatch,
} from "@/lib/communityTypes";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { FIXTURE_MATCHES } from "@/data/clubData";
import type { AnalyticsSummary } from "@/app/api/analytics/route";

export type AiIconPreset = "mono-bostero" | "chucky-bostero" | "bot-azul-oro" | "custom";

export interface SocialLinksConfig {
  instagram: string;
  x: string;
  email?: string;
}

export interface NextMatchConfig {
  confirmed: boolean;
  rival: string;
  competition: string;
  stadium: string;
  isoDate: string;
  timeLabel?: string;
}

function getDefaultNextMatchFromFixture(): NextMatchConfig {
  const next = FIXTURE_MATCHES.find(
    (m) => m.status === "upcoming" && m.isoDate && new Date(m.isoDate).getTime() > Date.now()
  );
  if (!next) {
    return {
      confirmed: false,
      rival: "A confirmar",
      competition: "Liga Profesional / AFA",
      stadium: "La Bombonera",
      isoDate: "",
    };
  }
  const rival = next.awayTeam === "Boca Juniors" ? next.homeTeam : next.awayTeam;
  return {
    confirmed: true,
    rival,
    competition: next.competition,
    stadium: next.stadium,
    isoDate: next.isoDate || "",
    timeLabel: next.timeLabel,
  };
}

const DEFAULT_NEXT_MATCH: NextMatchConfig = getDefaultNextMatchFromFixture();

interface AppPreferencesContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  enabledModules: Record<ModuleKey, boolean>;
  toggleModule: (key: ModuleKey) => void;
  resetModules: () => void;
  manifestoOpen: boolean;
  setManifestoOpen: (open: boolean) => void;
  aiIconPreset: AiIconPreset;
  setAiIconPreset: (preset: AiIconPreset) => void;
  aiCustomImageUrl: string;
  setAiCustomImageUrl: (url: string) => void;
  isSubscriber: boolean;
  activeNavModal: "stats" | "max-idols" | "idols" | null;
  setActiveNavModal: (modal: "stats" | "max-idols" | "idols" | null) => void;
  stadiumEffectsEnabled: boolean;
  setStadiumEffectsEnabled: (enabled: boolean) => void;
  nextMatchConfig: NextMatchConfig;
  setNextMatchConfig: (config: NextMatchConfig) => void;
  socialLinks: SocialLinksConfig;
  setSocialLinks: (links: SocialLinksConfig) => void;
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  openAiContactGuide: () => void;
  comingSoonMode: boolean;
  setComingSoonMode: (enabled: boolean) => void;
  isPreviewBypass: boolean;
  showDemoSponsors: boolean;
  setShowDemoSponsors: (show: boolean) => void;
  spotifyPlaylistUrl: string;
  setSpotifyPlaylistUrl: (url: string) => void;
  communityPolls: CommunityPoll[];
  setCommunityPolls: (polls: CommunityPoll[]) => void;
  communityRankings: CommunityRankings;
  setCommunityRankings: (rankings: CommunityRankings) => void;
  prodeMatches: ProdeMatch[];
  setProdeMatches: (matches: ProdeMatch[]) => void;
  vipEmails: string[];
  setVipEmails: (emails: string[]) => void;
  userEmail: string | null;
  accessToken: string | null;
  analyticsSummary: AnalyticsSummary | null;
}

const defaultModuleMap = MODULES.reduce((acc, mod) => {
  acc[mod.key] = mod.defaultEnabled;
  return acc;
}, {} as Record<ModuleKey, boolean>);

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("azul-noche");
  const [enabledModules, setEnabledModules] = useState<Record<ModuleKey, boolean>>(defaultModuleMap);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [aiIconPreset, setAiIconPresetState] = useState<AiIconPreset>("chucky-bostero");
  const [aiCustomImageUrl, setAiCustomImageUrlState] = useState<string>("");
  const [isSubscriber, setIsSubscriber] = useState<boolean>(false);
  const [activeNavModal, setActiveNavModal] = useState<"stats" | "max-idols" | "idols" | null>(null);
  const [stadiumEffectsEnabled, setStadiumEffectsEnabled] = useState<boolean>(true);
  const [nextMatchConfig, setNextMatchConfigState] = useState<NextMatchConfig>(DEFAULT_NEXT_MATCH);
  const [socialLinks, setSocialLinksState] = useState<SocialLinksConfig>(DEFAULT_SOCIAL_LINKS);
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [comingSoonMode, setComingSoonModeState] = useState<boolean>(false);
  const [isPreviewBypass, setIsPreviewBypass] = useState<boolean>(false);
  const [showDemoSponsors, setShowDemoSponsors] = useState<boolean>(false);
  const [spotifyPlaylistUrl, setSpotifyPlaylistUrlState] = useState<string>("");
  const [communityPolls, setCommunityPolls] = useState<CommunityPoll[]>([DEFAULT_POLL]);
  const [communityRankings, setCommunityRankings] = useState<CommunityRankings>(DEFAULT_RANKINGS);
  const [prodeMatches, setProdeMatches] = useState<ProdeMatch[]>([]);
  const [vipEmails, setVipEmails] = useState<string[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [analyticsSummary, setAnalyticsSummary] = useState<AnalyticsSummary | null>(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("bmd_theme") as ThemeId | null;
      if (savedTheme) {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "azul-noche");
      }

      const savedModules = localStorage.getItem("bmd_modules");
      if (savedModules) {
        setEnabledModules({ ...defaultModuleMap, ...JSON.parse(savedModules) });
      }

      const savedAiIcon = localStorage.getItem("bmd_ai_icon") as AiIconPreset | null;
      if (savedAiIcon) setAiIconPresetState(savedAiIcon);

      const savedAiUrl = localStorage.getItem("bmd_ai_custom_url");
      if (savedAiUrl) setAiCustomImageUrlState(savedAiUrl);

      const savedMatch = localStorage.getItem("bmd_next_match");
      if (savedMatch) {
        const parsedMatch = JSON.parse(savedMatch) as NextMatchConfig;
        if (
          parsedMatch.confirmed &&
          parsedMatch.isoDate &&
          new Date(parsedMatch.isoDate).getTime() > Date.now()
        ) {
          setNextMatchConfigState(parsedMatch);
        }
      }

      const savedSocial = localStorage.getItem("bmd_social_links");
      if (savedSocial) setSocialLinksState(JSON.parse(savedSocial));

      const params = new URLSearchParams(window.location.search);
      const forceManifesto = params.get("manifiesto") === "1";
      if (params.get("preview") === "1") {
        setIsPreviewBypass(true);
        localStorage.setItem("bmd_preview", "1");
      } else if (params.get("preview") === "0") {
        setIsPreviewBypass(false);
        localStorage.removeItem("bmd_preview");
      } else if (localStorage.getItem("bmd_preview") === "1") {
        setIsPreviewBypass(true);
      }

      const savedComingSoon = localStorage.getItem("bmd_coming_soon");
      if (savedComingSoon !== null) {
        setComingSoonModeState(savedComingSoon === "1");
      }

      fetch("/api/site-data")
        .then((r) => r.json())
        .then((data: {
          connected?: boolean;
          settings?: {
            modules_config?: {
              comingSoonMode?: boolean;
              nextMatch?: NextMatchConfig;
              communityPolls?: CommunityPoll[];
              communityRankings?: CommunityRankings;
              prodeMatches?: ProdeMatch[];
              vipEmails?: string[];
              analyticsSummary?: AnalyticsSummary;
            };
          } | null;
        }) => {
          const mc = data.settings?.modules_config;
          if (data.connected && mc) {
            if (typeof mc.comingSoonMode === "boolean") {
              setComingSoonModeState(mc.comingSoonMode);
            }
            if (mc.nextMatch && typeof mc.nextMatch === "object") {
              setNextMatchConfigState(mc.nextMatch);
              try {
                localStorage.setItem("bmd_next_match", JSON.stringify(mc.nextMatch));
              } catch {
                // ignore
              }
            }
            if (Array.isArray(mc.communityPolls) && mc.communityPolls.length > 0) {
              setCommunityPolls(mc.communityPolls);
            }
            if (mc.communityRankings && typeof mc.communityRankings === "object") {
              setCommunityRankings(mc.communityRankings);
            }
            if (Array.isArray(mc.prodeMatches)) {
              setProdeMatches(mc.prodeMatches);
            }
            if (Array.isArray(mc.vipEmails)) {
              setVipEmails(mc.vipEmails);
            }
            if (mc.analyticsSummary && typeof mc.analyticsSummary === "object") {
              setAnalyticsSummary(mc.analyticsSummary);
            }
          }
        })
        .catch(() => {
          // ignore
        });

      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const syncSession = (session: { user?: { email?: string | null }; access_token?: string } | null) => {
          const email = session?.user?.email?.toLowerCase() ?? null;
          setUserEmail(email);
          setAccessToken(session?.access_token ?? null);
          const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "maxitoresani@gmail.com").toLowerCase();
          if (email && email === adminEmail) {
            setIsSubscriber(true);
          }
        };
        supabase.auth.getSession().then(({ data }) => syncSession(data.session));
        supabase.auth.onAuthStateChange((_event, session) => syncSession(session));
      }

      if (params.get("sponsors") === "1") {
        setShowDemoSponsors(true);
      }

      const savedSpotify = localStorage.getItem("bmd_spotify_playlist");
      if (savedSpotify) setSpotifyPlaylistUrlState(savedSpotify);

      if (params.get("pago") === "ok" || params.get("vip") === "boca12") {
        setIsSubscriber(true);
        localStorage.setItem("bmd_subscriber", "1");
      } else if (localStorage.getItem("bmd_subscriber") === "1") {
        setIsSubscriber(true);
      }
      const seenManifesto = localStorage.getItem("bmd_seen_manifesto");
      if (forceManifesto || !seenManifesto) {
        setManifestoOpen(true);
      }

      if (!window.location.pathname.startsWith("/admin") && !sessionStorage.getItem("bmd_pv")) {
        sessionStorage.setItem("bmd_pv", "1");
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "pageview", referrer: document.referrer || "" }),
        }).catch(() => {});
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "azul-noche");
    }
  }, []);

  useEffect(() => {
    if (userEmail && vipEmails.map((e) => e.toLowerCase().trim()).includes(userEmail.toLowerCase())) {
      setIsSubscriber(true);
    }
  }, [userEmail, vipEmails]);

  const setTheme = (nextTheme: ThemeId) => {
    setThemeState(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("bmd_theme", nextTheme);
    } catch {
      // ignore
    }
  };

  const toggleModule = (key: ModuleKey) => {
    setEnabledModules((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("bmd_modules", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const resetModules = () => {
    setEnabledModules(defaultModuleMap);
    try {
      localStorage.removeItem("bmd_modules");
    } catch {
      // ignore
    }
  };

  const handleSetManifestoOpen = (open: boolean) => {
    setManifestoOpen(open);
    if (!open) {
      try {
        localStorage.setItem("bmd_seen_manifesto", "1");
      } catch {
        // ignore
      }
    }
  };

  const setAiIconPreset = (preset: AiIconPreset) => {
    setAiIconPresetState(preset);
    try {
      localStorage.setItem("bmd_ai_icon", preset);
    } catch {
      // ignore
    }
  };

  const setAiCustomImageUrl = (url: string) => {
    setAiCustomImageUrlState(url);
    try {
      localStorage.setItem("bmd_ai_custom_url", url);
    } catch {
      // ignore
    }
  };

  const setNextMatchConfig = (config: NextMatchConfig) => {
    setNextMatchConfigState(config);
    try {
      localStorage.setItem("bmd_next_match", JSON.stringify(config));
    } catch {
      // ignore
    }
  };

  const setSocialLinks = (links: SocialLinksConfig) => {
    setSocialLinksState(links);
    try {
      localStorage.setItem("bmd_social_links", JSON.stringify(links));
    } catch {
      // ignore
    }
  };

  const openAiContactGuide = () => {
    setAiOpen(true);
  };

  const setComingSoonMode = (enabled: boolean) => {
    setComingSoonModeState(enabled);
    try {
      localStorage.setItem("bmd_coming_soon", enabled ? "1" : "0");
    } catch {
      // ignore
    }
  };

  const setSpotifyPlaylistUrl = (url: string) => {
    setSpotifyPlaylistUrlState(url);
    try {
      localStorage.setItem("bmd_spotify_playlist", url);
    } catch {
      // ignore
    }
  };

  return (
    <AppPreferencesContext.Provider
      value={{
        theme,
        setTheme,
        enabledModules,
        toggleModule,
        resetModules,
        manifestoOpen,
        setManifestoOpen: handleSetManifestoOpen,
        aiIconPreset,
        setAiIconPreset,
        aiCustomImageUrl,
        setAiCustomImageUrl,
        isSubscriber,
        activeNavModal,
        setActiveNavModal,
        stadiumEffectsEnabled,
        setStadiumEffectsEnabled,
        nextMatchConfig,
        setNextMatchConfig,
        socialLinks,
        setSocialLinks,
        aiOpen,
        setAiOpen,
        openAiContactGuide,
        comingSoonMode,
        setComingSoonMode,
        isPreviewBypass,
        showDemoSponsors,
        setShowDemoSponsors,
        spotifyPlaylistUrl,
        setSpotifyPlaylistUrl,
        communityPolls,
        setCommunityPolls,
        communityRankings,
        setCommunityRankings,
        prodeMatches,
        setProdeMatches,
        vipEmails,
        setVipEmails,
        userEmail,
        accessToken,
        analyticsSummary,
      }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error("useAppPreferences must be used within ThemeProvider");
  }
  return ctx;
}
