import type { Breed } from "../../../types/breed";

export default {
  id: 136,
  details: {
    internal: "cavalier_king_charles_spaniel",
    public: ["Cavalier King Charles Spaniel", "Cavalier"],
    isOfficiallyPresented: false,
  },
  classification: {
    fci: {
      group: 9,
      section: 7,
      standardNumber: 136,
    },
  },
  podcast: [
    {
      number: 25,
      episode: "Liebe ist geduldig",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/261200-new-episode.mp3?v=3#t=365",
          type: "audio",
        },
      ],
      meta: {
        internal: "other",
        public: "Vergleich beim Outcross",
        timecode: 365,
        airDate: "2026-12-17",
        isGuessable: false,
        isGuessedCorrectly: undefined,
        guessedBy: undefined,
      },
    },
  ],
  furtherReading: [
    {
      name: "Wikipedia",
      url: "https://de.wikipedia.org/wiki/Cavalier_King_Charles_Spaniel",
    },
    {
      name: "FCI",
      url: "https://www.fci.be/en/nomenclature/CAVALIER-KING-CHARLES-SPANIEL-136.html",
    },
    {
      name: "VDH",
      url: "https://welpen.vdh.de/hunderassen/rasselexikon/ergebnis/cavalier-king-charles-spaniel",
    },
    {
      name: "Martin Rütter",
      url: "https://www.martinruetter.com/rassekunde/cavalier-king-charles-spaniel",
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
