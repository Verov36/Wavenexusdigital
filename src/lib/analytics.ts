// Google Analytics helpers. The gtag script itself is loaded by index.html (see vite.config.ts and public/ga.js).
const GA_TRACKING_ID = "G-Y6X0LLS4FD";

// Track page views
export function trackPageView(url: string) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
  if (typeof window !== "undefined") (window as any).oaiqPageView?.(url.split("?")[0]);
}

// OpenAI (ChatGPT Ads) pixel, set up in public/openai-pixel.js.
function openaiPixel(event: string, data: Record<string, unknown>) {
  if (typeof window !== "undefined" && (window as any).oaiq) {
    (window as any).oaiq("measure", event, data);
  }
}

// Ad conversion: call only after a form was accepted by the CRM. Sends no contact details.
export function trackLead() {
  openaiPixel("lead_created", { type: "customer_action" });
}

// Ad conversion: a Nexus Field demo request was accepted by the CRM (the site has no booking calendar).
export function trackAppointment() {
  openaiPixel("appointment_scheduled", { type: "customer_action" });
}

// Track custom events
export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number
) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}
