import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from "./components/Home"
import CreateCrewmate from './components/CreateCrewmate'
import CrewmateGallery from './components/CrewmateGallery'
import Sidebar from './components/Sidebar'
import UpdateCrewmate from './components/UpdateCrewmate'

function App() {

  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreateCrewmate />} />
            <Route path="/gallery" element={<CrewmateGallery />} />
            <Route path="/edit/:id" element={<UpdateCrewmate />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
