import uk from "@/locales/uk.json";

export const locale = uk;

export function t(path: string): string {
  const result = path.split(".").reduce<unknown>((acc, key) => {
    if (typeof acc === "object" && acc !== null && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }

    return path;
  }, locale as unknown);

  return typeof result === "string" ? result : path;
}
