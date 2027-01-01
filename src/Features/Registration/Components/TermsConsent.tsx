import { useFormContext } from 'react-hook-form';
import '../Styles/TermsConsent.css';

export function TermsConsent() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="card-info">
      <label className="terms">
        <input type="checkbox" {...register('acceptTerms')} />
        <span>
          I agree to the <a href="#">Summit Code of Conduct</a>, cancellation policy, and
          consent to attendee credential verification.
        </span>
      </label>

      {errors.acceptTerms && (
        <p className="field-error" role="alert">
          {String(errors.acceptTerms.message)}
        </p>
      )}
    </div>
  );
}
