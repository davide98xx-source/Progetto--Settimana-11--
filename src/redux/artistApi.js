import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const artistApi = createApi({
  reducerPath: "artistApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://striveschool-api.herokuapp.com/api/deezer/",
  }),
  endpoints: (builder) => ({
    getArtistTracks: builder.query({
      // stessa ricerca semplice della barra e della Home, che sappiamo funzionare
      query: (name) => `search?q=${encodeURIComponent(name)}`,
      // poi teniamo solo i brani di quell'artista esatto, con anteprima
      transformResponse: (response, _meta, name) => {
        const wanted = name.trim().toLowerCase();
        return (response.data ?? []).filter(
          (track) =>
            track.preview && track.artist.name.trim().toLowerCase() === wanted,
        );
      },
    }),
  }),
});

export const { useGetArtistTracksQuery } = artistApi;