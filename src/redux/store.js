import { configureStore } from "@reduxjs/toolkit";
import songsReducer from "./slices/songsSlice";
import recentReducer from "./slices/recentSlice";
import playerReducer from "./slices/playerSlice";
import likedReducer from "./slices/likedSlice";
import { artistApi } from "./artistApi";
import { loadState, saveState } from "./localStorage";

export const store = configureStore({
  reducer: {
    songs: songsReducer,
    recent: recentReducer,
    player: playerReducer,
    liked: likedReducer,
    [artistApi.reducerPath]: artistApi.reducer,
  },
  // il middleware gestisce cache, richieste duplicate e pulizia dei dati inutilizzati
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(artistApi.middleware),
  preloadedState: loadState(),
});

store.subscribe(() => saveState(store.getState()));