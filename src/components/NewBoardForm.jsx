import { useState } from 'react';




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
        <form onSubmit={handleSubmit}>
            <label>Board Title</label>
            <input type="text" value={title}  onChange={(event) => setTitle(event.target.value)} />
            <label>Owner Name</label>
            <input type="text"  value={owner} onChange={(event) => setOwner(event.target.value)}/>
            <p>{error}</p>
        <button type="submit">Create Board</button>
        </form>
    );
}

export default NewBoardForm;