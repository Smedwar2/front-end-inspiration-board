import { useState } from 'react';

function Board({ board, onBoardSelect, onBoardDelete, onBoardUpdate }) {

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
        <div onClick={() => onBoardSelect(board.board_id)}>
            {isEditing ? (
                <div onClick={(event) => event.stopPropagation()}>
                    <input
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                    <input
                        type="text"
                        value={owner}
                        onChange={(event) => setOwner(event.target.value)}
                    />

                    <p>{error}</p>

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
                    <h2>{board.title}</h2>
                    <p>by {board.owner}</p>
                <button type="button" onClick={(event) => {
                event.stopPropagation();
                setTitle(board.title);
                setOwner(board.owner);
                setError("");
                setIsEditing(true);
            }}>
                Edit
            </button>

            <button type="button" onClick={(event) => {
                event.stopPropagation();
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