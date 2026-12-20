import { useState } from 'react';




function NewBoardForm() {

const [title, setTitle] = useState("");
const [owner, setOwner] = useState("");

function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "" || owner.trim() === "") {
    console.log("Invalid form");
    return;
}
    console.log(title);
    console.log(owner);
}
    return (
        <form onSubmit={handleSubmit}>
            <label>Board Title</label>
            <input type="text" value={title}  onChange={(event) => setTitle(event.target.value)} />
            <label>Owner Name</label>
            <input type="text"  value={owner} onChange={(event) => setOwner(event.target.value)}/>
        <button type="submit">Create Board</button>
        </form>
    );
}

export default NewBoardForm;