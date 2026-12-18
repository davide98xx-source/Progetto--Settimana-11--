import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { searchTracks } from "../../api/deezer";

export const searchSongs = createAsyncThunk(
  "songs/searchSongs",
  async ({ key, query }, { rejectWithValue, signal }) => {
    try {
      // il signal permette di annullare davvero la richiesta di rete (promise.abort())
      const items = await searchTracks(query, signal);
      return { key, query, items };
    } catch (error) {
      return rejectWithValue({ key, message: error.message });
    }
  },
  {
    // le sezioni della Home non si ricaricano se hanno già i dati;
    // con force: true (pagina dei risultati) la ricerca parte sempre
    condition: ({ key, force = false }, { getState }) => {
      if (force) return true;
      const status = getState().songs.sections[key]?.status;
      return status !== "loading" && status !== "succeeded";
    },
  }
);

const songsSlice = createSlice({
  name: "songs",
  initialState: { sections: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        const { key, query } = action.meta.arg;
        state.sections[key] = { items: [], status: "loading", error: null, query };
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        const { key, query, items } = action.payload;
        state.sections[key] = { items, status: "succeeded", error: null, query };
      })
      .addCase(searchSongs.rejected, (state, action) => {
        // una richiesta annullata di proposito non è un errore: lo stato lo gestisce la nuova richiesta
        if (action.meta.aborted) return;
        const { key, query } = action.meta.arg;
        state.sections[key] = {
          items: [],
          status: "failed",
          error: action.payload?.message ?? "Errore sconosciuto",
          query,
        };
      });
  },
});

export default songsSlice.reducer;