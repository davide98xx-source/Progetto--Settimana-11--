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

    getAlbum: builder.query({
      query: (id) => `album/${id}`,
      transformResponse: (album) => {
        // Deezer risponde 200 anche per un album inesistente, con un campo "error"
        if (!album || album.error) return null;

        // i brani dentro un album non portano i dati dell'album: li aggiungiamo,
        // così le card, i preferiti e i recenti funzionano come per gli altri brani
        const albumInfo = {
          id: album.id,
          title: album.title,
          cover_medium: album.cover_medium,
        };

        const tracks = (album.tracks?.data ?? [])
          .filter((track) => track.preview)
          .map((track) => ({ ...track, album: albumInfo }));

        return {
          id: album.id,
          title: album.title,
          cover: album.cover_big ?? album.cover_medium,
          artist: album.artist?.name ?? "",
          releaseDate: album.release_date ?? "",
          tracks,
        };
      },
    }),
  }),
});

export const { useGetArtistTracksQuery, useGetAlbumQuery } = artistApi;