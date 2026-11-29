import type { Breed } from "../../../types/breed";

export default {
  id: 265,
  details: {
    internal: "norwegischer_lundehund",
    public: ["Norwegischer Lundehund", "Norsk Lundehund"],
  },
  classification: {
    fci: {
      group: 5,
      section: 2,
      standardNumber: 265,
    },
  },
  podcast: [
    {
      number: 22,
      episode: "Glück auf, Gelsenkirchen!",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/258912-new-episode.mp3?v=2#t=2882",
          type: "audio",
        },
      ],
      meta: {
        internal: "portrait",
        public: "Rasseportrait",
        timecode: 2882,
        airDate: "2026-11-26",
        isGuessable: true,
        isGuessedCorrectly: true,
        guessedBy: "audience",
      },
    },
  ],
  furtherReading: [
    {
      name: "Wikipedia",
      url: "https://de.wikipedia.org/wiki/Norwegischer_Lundehund",
    },
    {
      name: "FCI",
      url: "https://www.fci.be/de/nomenclature/NORWEGISCHER-LUNDEHUND-265.html",
    },
    {
      name: "VDH",
      url: "https://welpen.vdh.de/hunderassen/rasselexikon/ergebnis/norwegischer-lundehund",
    },
    {
      name: "Spotify-Folge",
      url: "https://open.spotify.com/episode/3497RLWyTnv0Yd03Y6TAGX",
    },
    {
      name: "podcast.de",
      url: "https://www.podcast.de/episode/711186224/022-glueck-auf-gelsenkirchen",
    },
  ],
} satisfies Breed;
