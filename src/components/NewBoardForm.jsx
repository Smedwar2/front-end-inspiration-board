import { useState } from 'react';
import './NewBoardForm.css';




function NewBoardForm({ createNewBoard }) {

const [title, setTitle] = useState("");
const [owner, setOwner] = useState("");
const [error, setError] = useState("");

function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "" || owner.trim() === "") {
    setError("Board title and owner name are required.");    
    return;
}

    setError("");

createNewBoard(title, owner)
    .then(() => {
        setTitle("");
        setOwner("");
    })
    .catch((error) => {
        setError(error.response?.data?.details || "Unable to create board.");
    });
}
    return (
    <form className="new-board-form" onSubmit={handleSubmit}>
        <label htmlFor="board-title">Board Title</label>
        <input
            id="board-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="board-owner">Owner Name</label>
        <input
            id="board-owner"
            type="text"
            value={owner}
            onChange={(event) => setOwner(event.target.value)}
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit">Create Board</button>
    </form>
);
}

export default NewBoardForm;