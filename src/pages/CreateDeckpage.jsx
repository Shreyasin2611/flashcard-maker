import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveDeck } from "../services/deckService";

export default function CreateDeckPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [cards, setCards] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function addCard() {
    if (!question.trim() || !answer.trim()) return;
    setCards([...cards, { question: question.trim(), answer: answer.trim() }]);
    setQuestion("");
    setAnswer("");
  }

  function removeCard(index) {
    setCards(cards.filter((_, i) => i !== index));
  }

  async function handleSave() {
    if (!title.trim() || cards.length === 0) {
      setError("Please enter a deck title and add at least one card.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await saveDeck(title.trim(), cards);
      navigate("/");
    } catch (e) {
      console.error(e);
      setError("Unable to save deck.");
      setSaving(false);
    }
  }

  return (
    <div style={{ padding: 16, maxWidth: 600, margin: "0 auto" }}>
      <h2>Create Deck</h2>

      <input
        placeholder="Deck title (e.g., DBMS)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: 12 }}
      />

      <h3>Add Card</h3>
      <input
        placeholder="Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: "100%", marginBottom: 8 }}
      />
      <textarea
        placeholder="Answer"
        rows={3}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        style={{ width: "100%", marginBottom: 8 }}
      />
      <button onClick={addCard}>Add card</button>

      <h3>Cards ({cards.length})</h3>
      {cards.map((c, i) => (
        <div
          key={i}
          style={{ border: "1px solid #888", borderRadius: 8, padding: 8, marginBottom: 8 }}
        >
          <p><b>Q:</b> {c.question}</p>
          <p><b>A:</b> {c.answer}</p>
          <button onClick={() => removeCard(i)}>Delete</button>
        </div>
      ))}

      {error && <p style={{ color: "tomato" }}>{error}</p>}
      <button onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save deck"}
      </button>
    </div>
  );
}