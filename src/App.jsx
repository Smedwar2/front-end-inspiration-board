import './App.css'
import BoardList from './components/BoardList.jsx'

function App() {
  const boards = [
  {
    board_id: 1,
    title: "Fitness Goals",
    owner: "Kodi"
  },
  {
    board_id: 2,
    title: "Travel Inspiration",
    owner: "Shameka"
  },
  {
    board_id: 3,
    title: "Career Goals",
    owner: "Nicky"
  }
]
  return (
    <div>
      <h1>Inspiration Board</h1>
      <main> 
        <BoardList boards={boards} />
      </main>
    </div>


  )
}

export default App

