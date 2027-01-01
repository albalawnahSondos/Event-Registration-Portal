import '../Styles/AttendeeInfo.css';
import { useFormContext } from 'react-hook-form';
import type { FormValues } from '../Type/vaildation';

const FormFields: { name: keyof FormValues; label: string; type: string }[] = [
  { name: 'firstName', label: 'First name', type: 'text' },
  { name: 'lastName', label: 'Last name', type: 'text' },
  { name: 'email', label: 'Email address', type: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel' },
  { name: 'company', label: 'Company / Organization', type: 'text' },
];

export function AttendeeInfo() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormValues>();

  return (
    <div className="card-info">
      <h2 className="crade-title">1. Attendee Info</h2>

      <div className="fields">
        {FormFields.map(({ name, label, type }) => (
          <label
            key={label}
            className={name === 'company' ? 'field full-width' : 'field'}
          >
            {label}
            <input type={type} {...register(name)} aria-invalid={Boolean(errors[name])} />
            {errors[name] && <span className="field-error">{errors[name]?.message}</span>}
          </label>
        ))}
      </div>
    </div>
  );
}
