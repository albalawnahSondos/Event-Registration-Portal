import EventDate from './Data/EventData.json';

import { Header } from './Features/Header/Component/header';
import { Speaker } from './Features/Speakers/Components/Speaker';
import './App.css';

function App() {
  return (
    <>
      <Header {...EventDate.event} />
      <div className="Feature-title">
        <h2>Featured Speakers</h2>
        <h3>{EventDate.speakers.length} Keynote Sessions</h3>
      </div>
      <section>
        <div className="cards">
          {EventDate.speakers.map((speaker) => (
            <Speaker key={speaker.id} {...speaker} />
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
