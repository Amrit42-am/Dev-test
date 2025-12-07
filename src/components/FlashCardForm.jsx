import { X } from "lucide-react";
import "../styles/FlashCardForm.css";
import { useRef } from "react";

function FlashCardForm({ showModal, onClose, onAddFlashCard }) {
    const questionRef = useRef(null);
    const answerRef = useRef(null);

    function submitCard(e) {
        e.preventDefault()
        if (!questionRef.current.value || !answerRef.current.value) return;
        const card = {
            question: questionRef.current.value,
            answer: answerRef.current.value
        }
        onAddFlashCard(card);
        onClose();
    }
    return (
    <>
        {showModal && (
            <div className="modal-overlay">
                <form className="flashcard-form" onSubmit={submitCard}>
                    <button className="close-btn" type="button" onClick={onClose}>
                        <X size={26} strokeWidth={2.5} />
                    </button>

                    <label>Question</label>
                    <input ref={questionRef} type="text" name="question"/>

                    <label>Answer</label>
                    <input ref={answerRef} type="text" name="answer"/>

                    <button type="submit">Add flashcard</button>
                </form>
            </div>
        )}
    </>
    )
}

export default FlashCardForm