import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { auth } from "./services/firebase";
import "./App.css";
import DecksPage from "./pages/DecksPage";
import CreateDeckPage from "./pages/CreateDeckpage";
import StudyPage from "./pages/StudyPage";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setReady(true);
      } else {
        signInAnonymously(auth).catch((err) => console.error(err));
      }
    });
    return unsub;
  }, []);

  if (!ready) return <p>Loading...</p>;

  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: 16, padding: 16 }}>
        <Link to="/">Decks</Link>
        <Link to="/create">Create</Link>
      </nav>
      <Routes>
        <Route path="/" element={<DecksPage />} />
        <Route path="/create" element={<CreateDeckPage />} />
        <Route path="/study/:deckId" element={<StudyPage />} />
      </Routes>
    </BrowserRouter>
  );
}