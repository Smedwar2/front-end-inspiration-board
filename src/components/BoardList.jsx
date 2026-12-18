import Board from './Board.jsx';

function BoardList({ boards }) {
    return (
        <div>
            {boards.map((board) => (
                <Board key={board.board_id} board={board} />
            ))}
        </div>
    )
}





export default BoardList;