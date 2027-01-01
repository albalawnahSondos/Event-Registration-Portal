import eventData from '../../../Data/EventData.json';
import { useFormContext, useWatch } from 'react-hook-form';
import "../Styles/DietaryPreference.css"

export function DietaryPreferenceSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const selected = useWatch({ name: 'dietary' });
  return (
    <div className="card-info">
      <div className="card-header">
        <h2 className="crade-title">4. Dietary Preference</h2>
      </div>
      <div className="dietary-options">
        {eventData.dietaryOptions.map((option) => (
          <label key={option} className="dietary-option">
            <input type="radio" value={option} {...register('dietary')} />
            {option}
          </label>
        ))}
      </div>
      {selected === 'Other' && (
        <label className="dietary-details">
          Specify dietary restriction / allergies
          <input type="text" {...register('dietaryDetails')} />
        </label>
      )}

      {errors.dietaryDetails && (
        <p className="field-error" role="alert">
          {String(errors.dietaryDetails.message)}
        </p>
      )}
    </div>
  );
}
