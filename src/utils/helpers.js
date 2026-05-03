export function formatTagLabel(tag) {
    return tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase();
  }
  
  export function formatRelativeTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffSec = Math.round(diffMs / 1000);
    const diffMin = Math.round(diffSec / 60);
    const diffHour = Math.round(diffMin / 60);
    const diffDay = Math.round(diffHour / 24);
  
    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  
    if (Math.abs(diffSec) < 60) return rtf.format(diffSec, "second");
    if (Math.abs(diffMin) < 60) return rtf.format(diffMin, "minute");
    if (Math.abs(diffHour) < 24) return rtf.format(diffHour, "hour");
    return rtf.format(diffDay, "day");
  }
  
  export function getTagGradient(tag, index, gradients, fallbacks) {
    const key = tag.toLowerCase();
    return gradients[key] ?? fallbacks[index % fallbacks.length];
  }