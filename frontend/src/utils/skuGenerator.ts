export function generateProductSku(params: {
  businessId?: string;
  category?: string;
  name?: string;
}): string {
  const bizPart = (params.businessId ?? "BIZ")
    .replace(/^biz-/i, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 3)
    .toUpperCase() || "BIZ";

  const catPart = (params.category ?? "GEN")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 3)
    .toUpperCase() || "GEN";

  const namePart = (params.name ?? "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 2)
    .toUpperCase();

  const timePart = Date.now().toString().slice(-4);
  const randPart = Math.floor(10 + Math.random() * 89);

  return namePart
    ? `${bizPart}-${catPart}-${namePart}${randPart}`
    : `${bizPart}-${catPart}-${timePart}${randPart}`;
}
