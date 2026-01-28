import Sidebar from './components/Sidebar'
import HeaderTabs from './components/HeaderTabs'
import SearchFilters from './components/SearchFilters'
import RouteInfo from './components/RouteInfo'
import FareSummary from './components/FareSummary'
import FlightList from './components/FlightList'
import './App.css'

const App = () => (
  <div className="app-container">
    <Sidebar />
    <div className="main-content">
      <HeaderTabs />
      <SearchFilters />
      <RouteInfo />
      <FareSummary />
      <FlightList />
    </div>
  </div>
)

export default App
