// import { use } from "react";
import "./App.css";
import FlashCard from "./components/FlashCard.jsx";
import FlashCardForm from "./components/FlashCardForm.jsx";
import { useState } from "react";
import { Plus } from "lucide-react";

function App() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [flashcards, setFlashcards] = useState([]);

  function addFlashCard(card) {
    const lastId = flashcards.length > 0 ? flashcards[flashcards.length - 1].id : -1
    const newId = lastId + 1
    const newCard = {id: newId, ...card}
    setFlashcards((prev) => [...prev, {id: newId, ...card}])
  }

  function deleteFlashCard(id) {
    setFlashcards((prev) => prev.filter((card) => card.id !== id))
  }

  function toggleModal() {
    setShowAddModal((prev) => !prev);
  }



  return (
  <>
    <nav>
      <h1 className="nav-title">FlashCard</h1>
      <button id="add-button" onClick={toggleModal}>
        <Plus />
      </button>
    </nav>
    <div>
      <FlashCardForm onAddFlashCard={addFlashCard} showModal={showAddModal} onClose={toggleModal} />
      <div className="flashcard-container">
        {flashcards?.map((item) => {
          return (
            <FlashCard question={item.question} answer={item.answer} key={item.id} onDelete={() => deleteFlashCard(item.id)} />
          )
        })}
      </div>
    </div>
  </>
  )
}

export default App
