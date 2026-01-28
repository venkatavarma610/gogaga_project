import './headerTabs.css'

const HeaderTabs = () => (
  <div className="header-tabs">
    <div className="holiday-tabs">
      <button className="active">Indian Holidays</button>
      <button>International Holidays</button>
    </div>

    <div className="package-tabs">
      <button className="active">With Flights</button>
      <button>Without Flights</button>
    </div>
  </div>
)

export default HeaderTabs
