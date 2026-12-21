import { useState } from 'react'
import './App.css'
import CardSection from './components/CardSection';

function App() {
  const [selectedBoard] = useState(null);


  return (
    <div className='app'>
      <CardSection selectedBoardId={selectedBoard?.boardId} />


    </div>
  )

};
export default App
