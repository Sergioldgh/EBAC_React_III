import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

function AlbumWithTracks({ album }) {
    const [showTracks, setShowTracks] = useState(false);

    const tracksUrl = showTracks
        ? `https://www.theaudiodb.com/api/v1/json/123/track.php?m=${album.idAlbum}`
        : null;

    const { data, loading, error } = useFetch(tracksUrl);

    return (
        <div className="card">
        <h3>{album.strAlbum}</h3>
        <p class="artist">{album.strArtist}</p>
        <img src={album.strAlbumThumb} alt="" />

        <button onClick={() => setShowTracks(!showTracks)}>
            {showTracks ? "Ocultar canciones" : "Mostrar canciones"}
        </button>

        {showTracks && (
            <>
            {loading && <p class="cargando">Cargando canciones...</p>}
            {error && <p>Error al cargar canciones</p>}

            {data?.track && (
                <ul className="track-list">
                {data.track.map((track) => (
                    <li key={track.idTrack}>
                    <Link to={`/song/${track.idTrack}`} className="track-link">
                        {track.intTrackNumber}. {track.strTrack}
                    </Link>
                    </li>
                ))}
                </ul>
            )}
            </>
        )}
        </div>
    );
}

export default AlbumWithTracks;