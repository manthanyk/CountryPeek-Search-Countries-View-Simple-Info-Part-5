import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Favourites from './pages/Favourites'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Home - Countries List</div>} />
        <Route path="/country/:cca3" element={<div>Country Detail</div>} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
