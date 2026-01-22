import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import AlbumWithTracks from "./AlbumWithTrack";
import './SearchResults.css';

function SearchResults({ artist }) {
    // const url = `https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artist}`;
    const url = `https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${artist}`;
    const { data, loading, error, refetch } = useFetch(url);

    if (loading) return <p class="cargando">Cargando...</p>;
    console.log(data);
    if (error)
    return (
        <div>
        <p>Hubo un problema al cargar los datos.</p>
        <button onClick={refetch}>Reintentar</button>
        </div>
    );

    if (!data || !data.album) {
    return <p>No se encontraron resultados.</p>;
    }

    return (
        <div className="song-list">
            {data.album.map((album) => (
                <AlbumWithTracks key={album.idAlbum} album={album}/>
            ))}
        </div>
    );
}

export default SearchResults;