import './App.css'
import BoardList from './components/BoardList.jsx'
import { useState } from 'react'
import NewBoardForm from './components/NewBoardForm.jsx'
import CardSection from './components/CardSection';

function App() {
const [boards, setBoards] = useState([
    {board_id: 1, title: "Fitness Goals", owner: "Kodi"},
    {board_id: 2, title: "Travel Inspiration", owner: "Shameka"},
    {board_id: 3, title: "Career Goals", owner: "Nicky"}
]);


const [selectedBoardId, setSelectedBoardId] = useState(null)
const [showBoardForm, setShowBoardForm] = useState(false);

function handleBoardSelect(boardId) {
    setSelectedBoardId(boardId)
}
function createNewBoard(title, owner) {
  const boardIds = boards.map((board) => board.board_id);
  
    const newBoard = {
        board_id: Math.max(0, ...boardIds) + 1,
        title: title,
        owner: owner
    };

    setBoards([...boards, newBoard]);
}
function deleteBoard(boardId) {
    const updatedBoards = boards.filter((board) => board.board_id !== boardId);
    setBoards(updatedBoards);

    if (selectedBoardId === boardId) {
        setSelectedBoardId(null);
    }
}
  return (
    <div className='app'>
      <h1>Inspiration Board</h1>
      <p>Selected Board ID: {selectedBoardId}</p>
      <main> 
        <button type="button" onClick={() => setShowBoardForm(!showBoardForm)}>
        {showBoardForm ? "Hide Form" : "New Board"} </button>   
        {showBoardForm && <NewBoardForm createNewBoard={createNewBoard} />}
        <BoardList boards={boards}
        onBoardSelect={handleBoardSelect}
        onBoardDelete={deleteBoard} />

      <CardSection selectedBoardId={selectedBoardId}/>
      </main>
    </div>


  )

};
export default App

