import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateTrip from './pages/CreateTrip'
import ViewTrip from './pages/ViewTrip'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                  element={<Home />} />
        <Route path="/crear"             element={<CreateTrip />} />
        <Route path="/itinerario/:id"    element={<ViewTrip />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App