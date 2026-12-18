function Board({ board, onBoardSelect }) {
    return (
        <div onClick={() => onBoardSelect(board.board_id)}>
            <h2>{board.title}</h2>
            <p>by {board.owner}</p>
        </div>
    )
}

export default Board