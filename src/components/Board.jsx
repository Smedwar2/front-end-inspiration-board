import { useState } from 'react';
import './Board.css';

function Board({ board, isSelected, onBoardSelect, onBoardDelete, onBoardUpdate }) {

    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(board.title);
    const [owner, setOwner] = useState(board.owner);
    const [error, setError] = useState("");


    function handleSave() {
        if (title.trim() === "" || owner.trim() === "") {
            setError("Board title and owner name are required.");
            return;
        }

        setError("");

        onBoardUpdate(board.board_id, title, owner)
            .then(() => {
                setIsEditing(false);
            })
            .catch((error) => {
                setError(error.response?.data?.message || "Unable to update board.");
            });
    }

    return (
        <div className={`board ${isSelected ? "board--selected" : ""}`}>
            {isEditing ? (
                <div className="board-edit-form">
                    <label htmlFor={`edit-title-${board.board_id}`}>
                        Board Title
                    </label>
                    <input
                        id={`edit-title-${board.board_id}`}
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />

                    <label htmlFor={`edit-owner-${board.board_id}`}>
                        Owner Name
                    </label>
                    <input
                        id={`edit-owner-${board.board_id}`}
                        type="text"
                        value={owner}
                        onChange={(event) => setOwner(event.target.value)}
                    />

                    {error && <p role="alert">{error}</p>}

                    <button type="button" onClick={handleSave}>
                        Save
                    </button>

                    <button type="button" onClick={() => {
                        setIsEditing(false);
                        setError("");
                    }}>
                        Cancel
                    </button>

                </div>
            ) : (
                <>
                    <button
                        type="button"
                        className="board-select"
                        aria-pressed={isSelected}
                        onClick={() => onBoardSelect(board.board_id)}
                    >
                        <span>{board.title}</span>
                        <span>by {board.owner}</span>
                    </button>
                    <button type="button" className="board-edit-button"
                        onClick={() => {
                            setTitle(board.title);
                            setOwner(board.owner);
                            setError("");
                            setIsEditing(true);
                        }}>
                        Edit
                    </button>

                    <button type="button"
                        className="board-delete-button"
                        onClick={() => {
                            onBoardDelete(board.board_id);
                        }}>
                        Delete
                    </button>
                </>

            )}

        </div>
    )
}

export default Board