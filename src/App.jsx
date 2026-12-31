import './App.css'
import Header from './components/header';
import BoardList from './components/BoardList.jsx'
import { useState, useEffect } from 'react'
import NewBoardForm from './components/NewBoardForm.jsx'
import CardSection from './components/CardSection';
import { getBoardsAPI, createBoardAPI, deleteBoardAPI, updateBoardAPI } from './api/boardApi';

function App() {
  const [boards, setBoards] = useState([]);


  const [selectedBoardId, setSelectedBoardId] = useState(null)
  const [showBoardForm, setShowBoardForm] = useState(false);
  const [openNewCard, setOpenNewCard] = useState(false);

  const selectedBoard = boards.find(
    (board) => board.board_id === selectedBoardId
);

  useEffect(() => {
    getBoardsAPI()
      .then((data) => {
        setBoards(data);
      })
      .catch((error) => {
        console.error("Error getting boards:", error);
      });
  }, []);


  function handleBoardSelect(boardId) {
    setSelectedBoardId(boardId)
  }
  function createNewBoard(title, owner) {
    const data = {
      title: title,
      owner: owner
    };

    return createBoardAPI(data)
      .then((newBoard) => {
        setBoards((prevBoards) => [...prevBoards, newBoard]);
      });
  }

  function deleteBoard(boardId) {
    return deleteBoardAPI(boardId)
      .then(() => {
        setBoards((prevBoards) =>
          prevBoards.filter((board) => board.board_id !== boardId)
        );

        if (selectedBoardId === boardId) {
          setSelectedBoardId(null);
        }
      })
      .catch((error) => {
        console.error("Error deleting board:", error);
      });
  }

  function updateBoard(boardId, title, owner) {
    const data = {
      title: title.trim(),
      owner: owner.trim()
    };

    return updateBoardAPI(boardId, data)
      .then(() => {
        setBoards((prevBoards) =>
          prevBoards.map((board) =>
            board.board_id === boardId
              ? { ...board, ...data }
              : board
          )
        );
      });
  }
  return (
    <div className='app'>
      <div className='header-section'>
        <Header
          onNewCard={() => {
            if (!selectedBoardId) {
              alert('Please select a board.');
              return;
            }

            setOpenNewCard(true);
          }}
        />
      </div>


      <main>
        <aside className="board-sidebar">
          <h2>My Boards</h2>
          <button
          className="new-board-button"
          type="button"
          onClick={() => setShowBoardForm(!showBoardForm)}>
            {showBoardForm ? "Hide Form" : "New Board"} </button>

          {showBoardForm && <NewBoardForm createNewBoard={createNewBoard} />}
          <BoardList boards={boards}
            selectedBoardId={selectedBoardId}
            onBoardSelect={handleBoardSelect}
            onBoardDelete={deleteBoard}
            onBoardUpdate={updateBoard}
          />
          </aside>
          <CardSection
            selectedBoardTitle={selectedBoard?.title}
            selectedBoardId={selectedBoardId}
            openNewCard={openNewCard}
            setOpenNewCard={setOpenNewCard}
          />
      </main>
    </div>


  )

};
export default App