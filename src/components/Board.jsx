function Board({ board }) {
    return (
        <div>
            <h2>{board.title}</h2>
            <p>by {board.owner}</p>
        </div>
    )
}

export default Board