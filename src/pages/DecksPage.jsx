import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDecks, deleteDeck } from "../services/deckService";

export default function DecksPage() {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setDecks(await getDecks());
      } catch (e) {
        console.error(e);
        setError("Unable to load decks.");
      }
      setLoading(false);
    }
    load();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure to delete this deck?")) return;
    await deleteDeck(id);
    setDecks((prev) => prev.filter((d) => d.id !== id));
  }

  if (loading) return <p>Loading decks...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>My Decks</h2>
      {decks.length === 0 && (
        <p>
          No decks yet. <Link to="/create">Create your first deck</Link>
        </p>
      )}
      {decks.map((d) => (
        <div
          key={d.id}
          style={{ border: "1px solid #888", borderRadius: 8, padding: 12, marginBottom: 12 }}
        >
          <h3>{d.title}</h3>
          <p>{d.cardCount} cards</p>
          <Link to={`/study/${d.id}`}>Study</Link>{" "}
          <button onClick={() => handleDelete(d.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}