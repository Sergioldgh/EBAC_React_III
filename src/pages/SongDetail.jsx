import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function SongDetail() {
    const { id } = useParams();

    const url = `https://www.theaudiodb.com/api/v1/json/123/track.php?h=${id}`;
    const { data, loading, error, refetch } = useFetch(url);

    if (loading) {
        return <p className="status">Cargando canción...</p>;
    }

    if (error) {
        return (
        <div className="status error">
            <p>Hubo un problema al cargar la canción.</p>
            <button onClick={refetch}>Reintentar</button>
        </div>
        );
    }

    if (!data || !data.track) {
        return <p className="status">Canción no encontrada.</p>;
    }

    const song = data.track[0];

    return (
        <div className="detail-container">
        <Link to="/" className="btn-back">
            Volver al inicio
        </Link>

        <h2>{song.strTrack}</h2>

        <p>
            <strong>Artista:</strong> {song.strArtist}
        </p>

        <p>
            <strong>Álbum:</strong> {song.strAlbum}
        </p>
        </div>
    );    
}

export default SongDetail;