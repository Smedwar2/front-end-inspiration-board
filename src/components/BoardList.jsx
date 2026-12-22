import Board from './Board.jsx';

function BoardList({ boards, onBoardSelect, onBoardDelete, onBoardUpdate  }) {
    return (
        <div>
            {boards.map((board) => (
                <Board 
                    key={board.board_id} 
                    board={board} 
                    onBoardSelect={onBoardSelect}
                    onBoardDelete={onBoardDelete}
                    onBoardUpdate={onBoardUpdate}
                />
            ))}
        </div>
    )
}





export default BoardList;