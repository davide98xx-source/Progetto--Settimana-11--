import { createSlice } from "@reduxjs/toolkit";

const playerSlice = createSlice({
  name: "player",
  initialState: {
    queue: [], // lista da cui è partito il brano
    index: -1, // posizione del brano corrente nella coda
    isPlaying: false,
    repeat: false,
    volume: 0.7,
  },
  reducers: {
    playQueue: (state, action) => {
      state.queue = action.payload.queue;
      state.index = action.payload.index;
      state.isPlaying = true;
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
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
  },
});

export const { playQueue, togglePlay, setPlaying, toggleRepeat, setVolume } = playerSlice.actions;

export const selectCurrentSong = (state) => state.player.queue[state.player.index];

export default playerSlice.reducer;