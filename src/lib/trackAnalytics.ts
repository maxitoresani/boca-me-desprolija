export type AnalyticsEventType =
  | "pageview"
  | "whatsapp_audio"
  | "ai_question"
  | "support_click"
  | "poll_vote"
  | "audio_play"
  | "trivia_play";

export function trackAnalyticsEvent(type: AnalyticsEventType): void {
  if (typeof window === "undefined") return;
  try {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore analytics errors
  }
}
