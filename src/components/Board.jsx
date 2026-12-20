function Board({ board, onBoardSelect, onBoardDelete }) {
    return (
        <div onClick={() => onBoardSelect(board.board_id)}>
            <h2>{board.title}</h2>
            <p>by {board.owner}</p>
            <button type="button" onClick={(event) => {
                event.stopPropagation();
                onBoardDelete(board.board_id);
            }}>
                Delete
            </button>
        </div>
    )
}

export default Board