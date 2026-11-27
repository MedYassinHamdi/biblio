// Today as "2026-11-27" (same format as <input type="date">)
export function today() {
    return new Date().toISOString().slice(0, 10);
}

// "2026-11-27" + 14 days -> "2026-12-11"
export function addDays(dateText, days) {
    const date = new Date(dateText);
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
}

// "2026-11-27" -> "27/11/2026"
export function formatDate(dateText) {
    if (!dateText) {
        return '';
    }
    return new Date(dateText).toLocaleDateString('fr-FR');
}

// Number of days between two dates (positive when "to" is later)
export function daysBetween(from, to) {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round((new Date(to) - new Date(from)) / oneDay);
}
