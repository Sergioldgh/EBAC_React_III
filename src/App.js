import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import SongDetail from "./pages/SongDetail";
import "./App.css";

function App() {
  const [artist, setArtist] = useState("");

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              artist={artist}
              setArtist={setArtist}
            />
          }
        />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;