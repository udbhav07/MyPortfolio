import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Trips from './pages/Trips.jsx'

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/trips">Trips</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trips" element={<Trips />} />
      </Routes>
    </>
  )
}
