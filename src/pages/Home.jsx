import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>✈️ TravelPlan</h1>
      <p>Armá tu itinerario y compartilo fácil.</p>
      <button onClick={() => navigate('/crear')}>
        Crear nuevo viaje
      </button>
    </div>
  )
}