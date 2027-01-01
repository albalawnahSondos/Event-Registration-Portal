import '../Styles/RegistrationSummary.css';
import { useFormContext, useWatch } from 'react-hook-form';
import type { FormValues } from '../Type/vaildation';
import { useEventData } from '../../../Data/eventStorage';
export function RegistrationSummary() {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<FormValues>();
  const formValues = useWatch({ control });
  const { ticketTypes, workshops } = useEventData();
  const selectedWorkshops = workshops.filter((w) =>
    formValues.workshops?.includes(String(w.id)),
  );

  /* Total Price */
  const ticket = ticketTypes.find((t) => String(t.id) === String(formValues.ticketType));

  const ticketSubtotal = ticket?.price ?? 0;

  const workshopsSubtotal = selectedWorkshops.reduce(
    (total, workshop) => total + workshop.price,
    0,
  );

  const finalTotal = ticketSubtotal + workshopsSubtotal;

  return (
    <aside className="card-info summary">
      <div className="summary-header">
        <h2>Registration Summary</h2>
        <span className="summary-badge">
          {ticket ? `1 Ticket • ${ticket.name}` : 'No ticket'}
        </span>
      </div>

      <dl className="summary-block">
        <dt>Attendee</dt>
        <dd>
          {`${formValues.firstName || ''} ${formValues.lastName || ''}`.trim() || '-'}
          <small>{formValues.company || '-'}</small>
        </dd>
        <dt>Email</dt>
        <dd>{formValues.email || '-'}</dd>
        <dt>Dietary Preference</dt>
        <dd>
          {' '}
          {formValues.dietary === 'Other'
            ? `Other: ${formValues.dietaryDetails || '-'}`
            : formValues.dietary || '-'}
        </dd>
      </dl>

      <div className="summary-block">
        {ticket && (
          <div className="summary-row">
            <span>
              {ticket.name}
              <small>{ticket.description}</small>
            </span>

            <strong>EGP {ticket.price}</strong>
          </div>
        )}

        <h3>Selected workshops</h3>
        {selectedWorkshops.length > 0 ? (
          selectedWorkshops.map((workshop) => (
            <div className="summary-row muted" key={workshop.id}>
              <span>{workshop.name}</span>
              <strong>EGP {workshop.price}</strong>
            </div>
          ))
        ) : (
          <p>No workshops selected</p>
        )}
      </div>

      <div className="summary-row summary-total">
        <span>Final Total</span>
        <strong>EGP {finalTotal}</strong>
      </div>

      <button type="submit" className="summary-button" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Complete registration'}
      </button>
    </aside>
  );
}
