export const chapters = [
  { id: "the-invitation", number: "01", title: "The Invitation" },
  { id: "the-person", number: "02", title: "The Person" },
  { id: "the-moments", number: "03", title: "The Moments" },
  { id: "the-mind", number: "04", title: "The Mind" },
  { id: "the-voice", number: "05", title: "The Voice & The Becoming" },
  { id: "the-words", number: "06", title: "The Words Left Unsaid" },
  { id: "still-becoming", number: "07", title: "Still Becoming" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const FULL_NAME = "AYANDA MUHAMMADUL AWWAL AYINLA";
export const SELAR_URL = "https://selar.com/ri3b02";
