import { createSlice } from "@reduxjs/toolkit";

const likedSlice = createSlice({
  name: "liked",
  initialState: { items: [] },
  reducers: {
    // se il brano c'è già lo toglie, altrimenti lo aggiunge in testa
    toggleLike: (state, action) => {
      const song = action.payload;
      const exists = state.items.some((s) => s.id === song.id);
      state.items = exists
        ? state.items.filter((s) => s.id !== song.id)
        : [song, ...state.items];
    },
    clearLiked: (state) => {
      state.items = [];
    },
  },
});

export const { toggleLike, clearLiked } = likedSlice.actions;
export default likedSlice.reducer;