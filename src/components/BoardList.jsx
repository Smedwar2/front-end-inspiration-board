import Board from './Board.jsx';

function BoardList({ boards, onBoardSelect, onBoardDelete }) {
    return (
        <div>
            {boards.map((board) => (
                <Board 
                    key={board.board_id} 
                    board={board} 
                    onBoardSelect={onBoardSelect}
                    onBoardDelete={onBoardDelete}
                />
            ))}
        </div>
    )
}





export default BoardList;