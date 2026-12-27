import {
  collection,
  addDoc,
  getDocs,
  doc,
  query,
  orderBy,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "./firebase";

function decksRef() {
  return collection(db, "users", auth.currentUser.uid, "decks");
}

function cardsRef(deckId) {
  return collection(db, "users", auth.currentUser.uid, "decks", deckId, "cards");
}

// Save the deck and all of its cards
export async function saveDeck(title, cards) {
  const deckDoc = await addDoc(decksRef(), {
    title,
    cardCount: cards.length,
    createdAt: serverTimestamp(),
  });

  const batch = writeBatch(db);
  cards.forEach((c) => {
    const ref = doc(cardsRef(deckDoc.id));
    batch.set(ref, { question: c.question, answer: c.answer, known: false });
  });
  await batch.commit();

  return deckDoc.id;
}

// Get all decks (newest first)
export async function getDecks() {
  const q = query(decksRef(), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Get all cards for a deck
export async function getCards(deckId) {
  const snap = await getDocs(cardsRef(deckId));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Delete the deck and all of its cards
export async function deleteDeck(deckId) {
  const snap = await getDocs(cardsRef(deckId));
  const batch = writeBatch(db);
  snap.docs.forEach((d) => batch.delete(d.ref));
  batch.delete(doc(db, "users", auth.currentUser.uid, "decks", deckId));
  await batch.commit();
}