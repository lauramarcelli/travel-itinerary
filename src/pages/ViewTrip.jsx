import { useParams } from 'react-router-dom'

export default function ViewTrip() {
  const { id } = useParams() // acá capturás el ID de la URL

  return (
    <div>
      <h2>Itinerario #{id}</h2>
      {/* Acá se va a mostrar el viaje */}
    </div>
  )
}