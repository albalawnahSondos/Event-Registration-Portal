import '../Styles/Ticket.css';
import EventDate from '../../../Data/EventData.json';
import { Ticket } from './Ticket';
import { useFormContext } from 'react-hook-form';

export function TicketSection() {
  const {
    formState: { errors },
  } = useFormContext();
  return (
    <div className="card-info">
      <div className="card-header">
        <h2 className="crade-title">2. Ticket Type</h2>
        <span>Select one option</span>
      </div>

      <div className="Tickets">
        {EventDate.ticketTypes.map((ticket) => (
          <Ticket key={ticket.id} {...ticket} />
        ))}
      </div>
      {errors.ticketType && (
        <p className="field-error" role="alert">
          {String(errors.ticketType.message)}
        </p>
      )}
    </div>
  );
}
