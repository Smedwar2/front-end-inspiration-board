import Board from './Board.jsx';

function BoardList({ boards, onBoardSelect }) {
    return (
        <div>
            {boards.map((board) => (
                <Board 
                    key={board.board_id} 
                    board={board} 
                    onBoardSelect={onBoardSelect}
                />
            ))}
        </div>
    )
}





export default BoardList;