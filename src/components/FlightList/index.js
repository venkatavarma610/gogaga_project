import FlightCard from './FlightCard'
import './flightList.css'

const FlightList = () => (
  <div className="flight-list">
    <div>
      <h4>Departure</h4>
      <FlightCard />
      <FlightCard />
    </div>

    <div>
      <h4>Return</h4>
      <FlightCard />
      <FlightCard />
    </div>
  </div>
)

export default FlightList
