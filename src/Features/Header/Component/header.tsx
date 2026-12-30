// import "../src/Features/Header/Style/header.css"
import '../Style/header.css';
import dateIcon from '../Assets/Images/date.png';
import locationIcon from '../Assets/Images/location.png';

import type { HeaderProps } from '../Types/Types';

export function Header({
  name,
  description,
  date,
  startTime,
  endTime,
  venue,
}: HeaderProps) {
  return (
    <>
      <header>
        <div className="event-title">
          <h2>REGISTRATION OPEN</h2>
          <p className="event-name">{name}</p>
          <p className="event-desc">{description}</p>
        </div>

        <div className="event-info">
          <span>
            <img src={dateIcon} alt=" event date " />
            <span className="event-date">
              {date}, {startTime}-{endTime}{' '}
            </span>
          </span>

          <span>
            <img src={locationIcon} alt="event location" />
            <span className="event-location">{venue}</span>
          </span>
        </div>
      </header>
    </>
  );
}
