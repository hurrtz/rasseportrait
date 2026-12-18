import type { Breed } from "../../../types/breed";

export default {
  id: 95,
  details: {
    internal: "epagneul_breton",
    public: [
      "Epagneul Breton",
      "Épagneul Breton",
      "Bretone",
      "Bretonischer Vorstehhund",
      "Brittany Spaniel",
      "Brittany",
    ],
  },
  classification: {
    fci: {
      group: 7,
      section: 1.2,
      standardNumber: 95,
    },
  },
  podcast: [
    {
      number: 25,
      episode: "Liebe ist geduldig",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/261200-new-episode.mp3?v=3#t=1665",
          type: "audio",
        },
      ],
      meta: {
        internal: "portrait",
        public: "Rasseportrait",
        timecode: 1665,
        airDate: "2026-12-17",
        isGuessable: true,
        isGuessedCorrectly: true,
        guessedBy: "mr",
      },
    },
  ],
  furtherReading: [
    {
      name: "Wikipedia",
      url: "https://de.wikipedia.org/wiki/Epagneul_Breton",
    },
    {
      name: "FCI",
      url: "https://www.fci.be/en/nomenclature/BRITTANY-SPANIEL-95.html",
    },
    {
      name: "VDH",
      url: "https://welpen.vdh.de/hunderassen/rasselexikon/ergebnis/epagneul-breton",
    },
    {
      name: "Spotify-Folge",
      url: "https://open.spotify.com/episode/7GpLphqpRAWLcqSrw4K6pF",
    },
    {
      name: "podcast.de",
      url: "https://www.podcast.de/episode/713786758/025-liebe-ist-geduldig",
    },
  ],
} satisfies Breed;
