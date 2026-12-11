// The Still He Moves mark: three stones set up as a cairn (testimonies, 1 Samuel 7:12)
// with a flame kept lit on top (prayer). One source for the header, favicon and share images.
export const MARK = {
  viewBox: "0 0 120 150",
  stones: [
    "M8 128c-1-12 22-20 52-21 30-1 54 6 54 18s-24 19-54 19S9 140 8 128z",
    "M22 96c0-10 17-16 38-16 22 0 36 6 36 15s-16 14-37 14-37-4-37-13z",
    "M36 68c1-7 11-11 24-11s22 4 22 11-10 10-23 10-23-3-23-10z",
  ],
  flame: "M60 4c5 9 17 16 17 31 0 10-8 17-17 17s-17-7-17-17c0-8 4-13 8-16 0 6 3 9 6 10-1-9 1-17 3-25z",
  heart: "M60 24c4 6 9 9 9 17 0 6-4 10-9 10s-9-4-9-10c0-4 2-7 4-9 1 3 2 5 4 5-1-5 0-9 1-13z",
};

/** Stone colours, bottom to top, and the flame, for each ground. */
export const MARK_TONES = {
  light: { stones: ["#1b4a9e", "#4a84d6", "#a9ccf5"], flame: "#ff6b3d", heart: "#ffb08a" },
  dark: { stones: ["#8db4ea", "#c3d9f6", "#eef5fd"], flame: "#ff7a3d", heart: "#ffc29a" },
};

