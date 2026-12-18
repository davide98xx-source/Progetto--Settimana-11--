import { configureStore } from "@reduxjs/toolkit";
import songsReducer from "./slices/songsSlice";
import recentReducer from "./slices/recentSlice";
import playerReducer from "./slices/playerSlice";
import likedReducer from "./slices/likedSlice";
import { loadState, saveState } from "./localStorage";

export const store = configureStore({
  reducer: {
    songs: songsReducer,
    recent: recentReducer,
    player: playerReducer,
    liked: likedReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => saveState(store.getState()));