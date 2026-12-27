import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCards } from "../services/deckService";

export default function StudyPage() {
  const { deckId } = useParams();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownCount, setKnownCount] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        setCards(await getCards(deckId));
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    }
    load();
  }, [deckId]);

  function next(known) {
    if (known) setKnownCount((c) => c + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  function restart() {
    setIndex(0);
    setKnownCount(0);
    setFlipped(false);
  }

  if (loading) return <p>Loading cards...</p>;

  if (cards.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <p>This deck has no cards.</p>
        <Link to="/">Back to decks</Link>
      </div>
    );
  }

  if (index >= cards.length) {
    return (
      <div style={{ padding: 16, textAlign: "center" }}>
        <h2>Done!</h2>
        <p style={{ fontSize: 24 }}>
          {knownCount} / {cards.length} known
        </p>
        <button onClick={restart}>Study again</button>{" "}
        <Link to="/">Back to decks</Link>
      </div>
    );
  }

  const card = cards[index];

  return (
    <div style={{ padding: 16, maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
      <p>
        Card {index + 1} of {cards.length}
      </p>

      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          border: "1px solid #888",
          borderRadius: 12,
          padding: 32,
          minHeight: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: 20,
        }}
      >
        {flipped ? card.answer : card.question}
      </div>
      <p style={{ opacity: 0.6 }}>
        {flipped ? "Answer" : "Question (click to flip)"}
      </p>

      {flipped && (
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={() => next(false)}>Not yet</button>
          <button onClick={() => next(true)}>Got it</button>
        </div>
      )}
    </div>
  );
}