import './sidebar.css'

const Sidebar = () => (
  <div className="sidebar">
    <h2 className="logo">Gogaga</h2>

    <ul className="menu">
      <li>Dashboard</li>
      <li>Leads</li>
      <li className="active">Itineraries</li>
      <li>Reports</li>
    </ul>

    <h4>User Control</h4>
    <ul className="menu">
      <li>Agents</li>
      <li>Customers</li>
    </ul>
  </div>
)

export default Sidebar
