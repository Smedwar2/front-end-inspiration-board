import Board from './Board.jsx';

function BoardList({ boards, selectedBoardId, onBoardSelect, onBoardDelete, onBoardUpdate  }) {
    return (
        <div>
            {boards.map((board) => (
                <Board 
                    key={board.board_id} 
                    board={board} 
                    isSelected={board.board_id === selectedBoardId}
                    onBoardSelect={onBoardSelect}
                    onBoardDelete={onBoardDelete}
                    onBoardUpdate={onBoardUpdate}
                />
            ))}
        </div>
    )
}





export default BoardList;