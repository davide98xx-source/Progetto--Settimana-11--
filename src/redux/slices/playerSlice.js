import { createSlice } from "@reduxjs/toolkit";

const playerSlice = createSlice({
  name: "player",
  initialState: {
    queue: [], // lista da cui è partito il brano
    index: -1, // posizione del brano corrente nella coda
    played: [], // cronologia degli indici ascoltati (serve alla modalità casuale)
    isPlaying: false,
    repeat: false,
    shuffle: false,
    volume: 0.7,
  },
  reducers: {
    // history: "reset" (default) = nuova partenza, "push" = avanti in casuale, "pop" = indietro in casuale
    playQueue: (state, action) => {
      const { queue, index, history = "reset" } = action.payload;
      state.queue = queue;
      state.index = index;
      state.isPlaying = true;

      if (history === "push") state.played.push(index);
      else if (history === "pop") state.played.pop();
      else state.played = [index];
    },
    togglePlay: (state) => {
      if (state.index >= 0) state.isPlaying = !state.isPlaying;
    },
    setPlaying: (state, action) => {
      state.isPlaying = action.payload;
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat;
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle;
      // la cronologia riparte dal brano corrente
      state.played = state.index >= 0 ? [state.index] : [];
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
  },
});

export const { playQueue, togglePlay, setPlaying, toggleRepeat, toggleShuffle, setVolume } =
  playerSlice.actions;

export const selectCurrentSong = (state) => state.player.queue[state.player.index];

// sceglie a caso tra gli indici della coda non ancora riprodotti (null se sono finiti)
export const getRandomNextIndex = ({ queue, played }) => {
  const candidates = queue.map((_, i) => i).filter((i) => !played.includes(i));
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
};

export default playerSlice.reducer;