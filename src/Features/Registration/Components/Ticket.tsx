import '../Styles/Ticket.css';
import { useFormContext } from 'react-hook-form';

import type { TicketProps } from '../PropsTypes/TicketPropsType';


export function Ticket({ id, name, description, price, benefits }: TicketProps) {
  const { register } = useFormContext();
  return (
    <label className="Ticket-info">
      <div>
        <h3>{name}</h3>
        <input type="radio" value={id} {...register('ticketType')} />
      </div>

      <p>{description}</p>
      <ul>
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <div className="ticket-price">
        <strong>EGP {price}</strong>
      </div>
    </label>
  );
}
