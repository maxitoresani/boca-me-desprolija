export async function shareAudioToWhatsApp(params: {
  id: string;
  speaker: string;
  title: string;
  transcript: string;
  audioUrl?: string;
}) {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://boca-me-desprolija.vercel.app";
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
