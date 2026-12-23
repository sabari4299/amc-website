// Stagger helper: delay(2) -> 200ms delay (read by the CSS as --d)
export function delay(index, step = 100) {
  return { "--d": `${index * step}ms` };
}

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
