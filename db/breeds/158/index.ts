import type { Breed } from "../../../types/breed";

export default {
  id: 158,
  details: {
    internal: "greyhound",
    public: ["Greyhound", "Großer Englischer Windhund"],
  },
  classification: {
    fci: {
      group: 10,
      section: 3,
      standardNumber: 158,
    },
  },
  podcast: [
    {
      number: 24,
      episode: "Dackel auf Bewährung",
      sources: [
        {
          url: "https://cdn.audiorella.com/podcasts/1781-tierisch-menschlich/260567-new-episode.mp3?v=2#t=1726",
          type: "audio",
        },
      ],
      meta: {
        internal: "portrait",
        public: "Rasseportrait",
        timecode: 1726,
        airDate: "2026-12-10",
        isGuessable: true,
        isGuessedCorrectly: false,
        guessedBy: "mr",
      },
    },
  ],
  furtherReading: [
    {
      name: "Wikipedia",
      url: "https://de.wikipedia.org/wiki/Greyhound_(Hunderasse)",
    },
    {
      name: "FCI",
      url: "https://www.fci.be/en/nomenclature/GREYHOUND-158.html",
    },
    {
      name: "VDH",
      url: "https://welpen.vdh.de/hunderassen/rasselexikon/ergebnis/greyhound",
    },
    {
      name: "Martin Rütter",
      url: "https://www.martinruetter.com/rassekunde/greyhound",
    },
    {
      name: "Spotify-Folge",
      url: "https://open.spotify.com/episode/3aWcSFb5ONmy20W3W49KN0",
    },
    {
      name: "podcast.de",
      url: "https://www.podcast.de/episode/712884452/024-dackel-auf-bewaehrung",
    },
  ],
} satisfies Breed;
