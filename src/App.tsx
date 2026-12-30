import EventDate from '../src/Data/EventData.json';

import { Header } from './Features/Header/Component/header';

function App() {
  return (
    <Header
      name={EventDate.event.name}
      description={EventDate.event.description}
      date={EventDate.event.date}
      startTime={EventDate.event.startTime}
      endTime={EventDate.event.endTime}
      venue={EventDate.event.venue}
    />
  );
}

export default App;
