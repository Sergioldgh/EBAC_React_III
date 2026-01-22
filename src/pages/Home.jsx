import SearchBar from "../components/SearchBar";
import SearchResults from "../components/SearchResults";

function Home({ artist, setArtist }) {
    return (
        <div className="container">
        <SearchBar value={artist} onSearch={setArtist} />

        {artist && <SearchResults artist={artist} />}
        </div>
    );
}

export default Home;