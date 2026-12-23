const plural = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;

/** "1 year 11 months" between two "YYYY-MM" dates. */
export function calculateDuration(startDate, endDate) {
  const [startYear, startMonth] = startDate.split("-").map(Number);
  const [endYear, endMonth] = endDate.split("-").map(Number);
  const total = (endYear - startYear) * 12 + (endMonth - startMonth);
  const years = Math.floor(total / 12);
  const months = total % 12;

  return [years && plural(years, "year"), months && plural(months, "month")].filter(Boolean).join(" ");
}

export function formatDate(date) {
  if (date === "Present") return date;
  const [year, month] = date.split("-");
  return new Date(year, month - 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}
