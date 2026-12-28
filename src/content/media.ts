import certificate from "@/assets/recipient/achievements/fellowship-certificate.jpg.asset.json";
import inTheAudience from "@/assets/recipient/memories/in-the-audience.jpg.asset.json";
import seatedAloneWide from "@/assets/recipient/memories/seated-alone-wide.jpg.asset.json";
import seatedAlone from "@/assets/recipient/memories/seated-alone.jpg.asset.json";
import togetherCelebration from "@/assets/recipient/memories/together-celebration.jpg.asset.json";
import togetherEvening from "@/assets/recipient/memories/together-evening.jpg.asset.json";
import gownMonochrome from "@/assets/recipient/portraits/gown-monochrome.jpg.asset.json";
import purplePortrait from "@/assets/recipient/portraits/purple-portrait.jpg.asset.json";
import studioPortraitClose from "@/assets/recipient/portraits/studio-portrait-close.jpg.asset.json";
import studioPortrait from "@/assets/recipient/portraits/studio-portrait.jpg.asset.json";
import microphonePurple from "@/assets/recipient/speaking/microphone-purple.jpg.asset.json";
import microphoneTable from "@/assets/recipient/speaking/microphone-table.jpg.asset.json";
import stateMeeting from "@/assets/recipient/speaking/state-meeting.jpg.asset.json";
import candidEventPoster from "@/assets/recipient/videos/candid-event-poster.jpg.asset.json";
import candidEvent from "@/assets/recipient/videos/candid-event.mp4.asset.json";
import togetherIndoorsPoster from "@/assets/recipient/videos/together-indoors-poster.jpg.asset.json";
import togetherIndoors from "@/assets/recipient/videos/together-indoors.mp4.asset.json";
import togetherOutdoorsPoster from "@/assets/recipient/videos/together-outdoors-poster.jpg.asset.json";
import togetherOutdoors from "@/assets/recipient/videos/together-outdoors.mp4.asset.json";

export type Photo = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Video = {
  id: string;
  src: string;
  poster: string;
  title: string;
  width: number;
  height: number;
};

const photo = (id: string, src: string, width: number, height: number, alt: string): Photo => ({
  id,
  src,
  alt,
  width,
  height,
});

export const photos = {
  studioPortrait: photo(
    "studio-portrait",
    studioPortrait.url,
    512,
    768,
    "Studio portrait of Ayanda Muhammadul Awwal Ayinla in a striped kaftan and embroidered cap",
  ),
  gownMonochrome: photo(
    "gown-monochrome",
    gownMonochrome.url,
    615,
    615,
    "Black and white photograph of Ayanda Muhammadul Awwal Ayinla standing outdoors in a gown",
  ),
  purplePortrait: photo(
    "purple-portrait",
    purplePortrait.url,
    720,
    1080,
    "Close portrait of Ayanda Muhammadul Awwal Ayinla in a purple kaftan, looking into the camera",
  ),
  togetherEvening: photo(
    "together-evening",
    togetherEvening.url,
    1280,
    914,
    "Asma Abisade and Ayanda Muhammadul Awwal Ayinla standing together in the evening, both smiling",
  ),
  togetherCelebration: photo(
    "together-celebration",
    togetherCelebration.url,
    832,
    1280,
    "Ayanda Muhammadul Awwal Ayinla and Asma Abisade standing side by side in front of a welcome backdrop",
  ),
  seatedAlone: photo(
    "seated-alone",
    seatedAlone.url,
    768,
    512,
    "Ayanda Muhammadul Awwal Ayinla sitting alone among rows of red seats",
  ),
  seatedAloneWide: photo(
    "seated-alone-wide",
    seatedAloneWide.url,
    768,
    512,
    "Ayanda Muhammadul Awwal Ayinla seated in an empty hall of red seats, looking at the camera",
  ),
  inTheAudience: photo(
    "in-the-audience",
    inTheAudience.url,
    716,
    1080,
    "Ayanda Muhammadul Awwal Ayinla seated among an audience in a blue kaftan",
  ),
  microphonePurple: photo(
    "microphone-purple",
    microphonePurple.url,
    720,
    1080,
    "Ayanda Muhammadul Awwal Ayinla speaking into a microphone",
  ),
  microphoneTable: photo(
    "microphone-table",
    microphoneTable.url,
    680,
    1024,
    "Ayanda Muhammadul Awwal Ayinla seated at a table, speaking into a microphone and gesturing",
  ),
  stateMeeting: photo(
    "state-meeting",
    stateMeeting.url,
    719,
    1080,
    "Ayanda Muhammadul Awwal Ayinla in an orange kaftan at the state meeting",
  ),
  certificate: photo(
    "fellowship-certificate",
    certificate.url,
    880,
    623,
    "Certificate of completion for a nine-month Product Design fellowship, April to December 2026",
  ),
  studioPortraitClose: photo(
    "studio-portrait-close",
    studioPortraitClose.url,
    512,
    768,
    "Close studio portrait of Ayanda Muhammadul Awwal Ayinla",
  ),
} satisfies Record<string, Photo>;

/** Order the full-screen viewer moves through: the order the photographs appear in the journey. */
export const gallery: Photo[] = [
  photos.studioPortrait,
  photos.gownMonochrome,
  photos.purplePortrait,
  photos.togetherEvening,
  photos.togetherCelebration,
  photos.seatedAlone,
  photos.seatedAloneWide,
  photos.inTheAudience,
  photos.microphonePurple,
  photos.microphoneTable,
  photos.stateMeeting,
  photos.certificate,
  photos.studioPortraitClose,
];

export const videos = {
  togetherIndoors: {
    id: "together-indoors",
    src: togetherIndoors.url,
    poster: togetherIndoorsPoster.url,
    title: "Asma and Ayanda together, indoors",
    width: 576,
    height: 1024,
  },
  togetherOutdoors: {
    id: "together-outdoors",
    src: togetherOutdoors.url,
    poster: togetherOutdoorsPoster.url,
    title: "Asma and Ayanda together, outdoors",
    width: 528,
    height: 944,
  },
  candidEvent: {
    id: "candid-event",
    src: candidEvent.url,
    poster: candidEventPoster.url,
    title: "A candid moment at an event",
    width: 576,
    height: 1024,
  },
} satisfies Record<string, Video>;
