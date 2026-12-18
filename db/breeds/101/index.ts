import type { Breed } from "../../../types/breed";

export default {
  id: 101,
  details: {
    internal: "franzoesische_bulldogge",
    public: [
      "Französische Bulldogge",
      "Bouledogue Français",
      "French Bulldog",
      "Frenchie",
    ],
    isOfficiallyPresented: false,
  },
  classification: {
    fci: {
      group: 9,
      section: 11,
      standardNumber: 101,
    },
  },
  podcast: [
    {
      number: 25,
      episode: "Liebe ist geduldig",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/261200-new-episode.mp3?v=3#t=258",
          type: "audio",
        },
      ],
      meta: {
        internal: "other",
        public: "Outcross mit dem Papillon",
        timecode: 258,
        airDate: "2026-12-17",
        isGuessable: false,
        isGuessedCorrectly: undefined,
        guessedBy: undefined,
      },
    },
    {
      number: 23,
      episode: "Vertretungsstunde",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/259987-new-episode.mp3?v=2#t=409",
          type: "audio",
        },
      ],
      meta: {
        internal: "other",
        public: "Zucht auf Farbe und Langhaar",
        timecode: 409,
        airDate: "2026-12-03",
        isGuessable: false,
        isGuessedCorrectly: undefined,
        guessedBy: undefined,
      },
    },
  ],
  furtherReading: [
    {
      name: "Wikipedia",
      url: "https://de.wikipedia.org/wiki/Französische_Bulldogge",
    },
    {
      name: "FCI",
      url: "https://www.fci.be/en/nomenclature/FRENCH-BULLDOG-101.html",
    },
    {
      name: "VDH",
      url: "https://welpen.vdh.de/hunderassen/rasselexikon/ergebnis/franzoesische-bulldogge",
    },
    {
      name: "Martin Rütter",
      url: "https://www.martinruetter.com/rassekunde/franzoesische-bulldogge",
    },
    {
      name: "Spotify · Folge 25",
      url: "https://open.spotify.com/episode/7GpLphqpRAWLcqSrw4K6pF",
    },
    {
      name: "podcast.de · Folge 25",
      url: "https://www.podcast.de/episode/713786758/025-liebe-ist-geduldig",
    },
    {
      name: "Spotify · Folge 23",
      url: "https://open.spotify.com/episode/11uW7LSxJKzR4UG4Gso0nU",
    },
    {
      name: "podcast.de · Folge 23",
      url: "https://www.podcast.de/episode/712067665/023-vertretungsstunde",
    },
  ],
} satisfies Breed;
