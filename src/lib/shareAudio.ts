export async function shareAudioToWhatsApp(params: {
  id: string;
  speaker: string;
  title: string;
  transcript: string;
  audioUrl?: string;
}) {
  if (typeof window !== "undefined") {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "whatsapp_audio" }),
    }).catch(() => {});
  }
  const origin = typeof window !== "undefined" ? window.location.origin : "https://www.bocamedesprolija.com.ar";
  const shareText = `💙💛 ${params.speaker} — "${params.transcript}"\n\nEscuchalo en Boca me desprolija: ${
    params.audioUrl ? `${origin}${params.audioUrl}` : origin
  }`;

  if (params.audioUrl && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const res = await fetch(params.audioUrl);
      const blob = await res.blob();
      const file = new File([blob], `${params.id}.mp3`, { type: "audio/mpeg" });
      if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `${params.speaker} — ${params.title}`,
          text: `💙💛 ${params.speaker}: "${params.transcript}"`,
          files: [file],
        });
        return;
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
    }
  }

  if (typeof window !== "undefined") {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer");
  }
}

export async function shareSiteLink(): Promise<"shared" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";
  const shareUrl = window.location.origin;

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: "Boca me desprolija",
        text: "Mirá Boca me desprolija — información precisa, mística azul y oro y cero humo.",
        url: shareUrl,
      });
      return "shared";
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return "failed";
    }
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareUrl);
      return "copied";
    }
  } catch {
    // fallback below
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = shareUrl;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok ? "copied" : "failed";
  } catch {
    return "failed";
  }
}
