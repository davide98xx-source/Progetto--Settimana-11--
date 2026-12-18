import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { searchTracks } from "../../api/deezer";

export const searchSongs = createAsyncThunk(
  "songs/searchSongs",
  async ({ key, query }, { rejectWithValue }) => {
    try {
      const items = await searchTracks(query);
      return { key, items };
    } catch (error) {
      return rejectWithValue({ key, message: error.message });
    }
  },
  {
    // evita doppie chiamate (es. StrictMode) se la sezione è già caricata o in caricamento
    condition: ({ key }, { getState }) => {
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
        const { key } = action.meta.arg;
        state.sections[key] = { items: [], status: "loading", error: null };
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        const { key, items } = action.payload;
        state.sections[key] = { items, status: "succeeded", error: null };
      })
      .addCase(searchSongs.rejected, (state, action) => {
        const { key } = action.meta.arg;
        state.sections[key] = {
          items: [],
          status: "failed",
          error: action.payload?.message ?? "Errore sconosciuto",
        };
      });
  },
});

export default songsSlice.reducer;