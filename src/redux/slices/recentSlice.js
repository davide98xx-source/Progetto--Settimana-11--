import { createSlice } from "@reduxjs/toolkit";
import { playQueue } from "./playerSlice";

const MAX_RECENT = 6;

const recentSlice = createSlice({
  name: "recent",
  initialState: { items: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, action) => {
      const { queue, index } = action.payload;
      const song = queue[index];
      if (!song) return;
      // toglie il duplicato, mette il brano in testa e tiene solo gli ultimi 6
      state.items = [song, ...state.items.filter((s) => s.id !== song.id)].slice(0, MAX_RECENT);
    });
  },
});

export default recentSlice.reducer;