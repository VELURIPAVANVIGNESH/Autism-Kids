import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RenderGames from './pages/RenderGames'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/games' element={<RenderGames />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
