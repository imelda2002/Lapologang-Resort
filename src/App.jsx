import { useState } from 'react';
import Header from './component/Header';
import Home from './component/Home';
import Rooms from './component/Rooms';
import LocationAndAttraction from './component/LocationAndAttraction';
import './App.css';

function App() {
  const [searchCriteria, setSearchCriteria] = useState(null);

  const handleNavigate = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickSearch = (criteria) => {
    setSearchCriteria(criteria);
    handleNavigate('booking-enquiry');
  };

  return (
    <>
      <Header onNavigate={handleNavigate} />
      <main>
        <Home
          onQuickSearch={handleQuickSearch}
          onExploreRooms={() => handleNavigate('rooms')}
        />
        <Rooms initialSearch={searchCriteria} />
        <LocationAndAttraction />
      </main>
    </>
  );
}

export default App;