export default function FlashCard({ question, answer, flipped, onFlip }) {
  return (
    <div className="flashcard-scene" onClick={onFlip}>
      <div className={`flashcard ${flipped ? "is-flipped" : ""}`}>
        <div className="flashcard-face flashcard-front">{question}</div>
        <div className="flashcard-face flashcard-back">{answer}</div>
      </div>
    </div>
  );
}