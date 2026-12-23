/** What the front page says once to someone who just left their account. */
export const ARRIVAL_MESSAGES = {
  "signed-out": "Çıkış yaptın.",
  deleted: "Hesabın ve hesaba bağlı okuma verilerin silindi.",
};

export type Arrival = keyof typeof ARRIVAL_MESSAGES;

export function arrivalFrom(value: string | string[] | undefined): Arrival | null {
  return typeof value === "string" && Object.hasOwn(ARRIVAL_MESSAGES, value)
    ? (value as Arrival)
    : null;
}
