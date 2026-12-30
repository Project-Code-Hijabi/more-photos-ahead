export const chapters = [
  { id: "the-invitation", number: "01", title: "Opening" },
  { id: "the-person", number: "02", title: "The Person" },
  { id: "the-moments", number: "03", title: "Our Moments" },
  { id: "the-mind", number: "04", title: "Inked Soul" },
  { id: "the-voice", number: "05", title: "Your Voice & Growth" },
  { id: "the-words", number: "06", title: "A Letter for You" },
  { id: "still-becoming", number: "07", title: "Happy Birthday" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const FULL_NAME = "AYANDA MUHAMMADUL AWWAL AYINLA";
export const SELAR_URL = "https://selar.com/ri3b02";
