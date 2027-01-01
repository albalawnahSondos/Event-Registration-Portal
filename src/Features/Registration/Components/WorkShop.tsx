import '../Styles/WorkShop.css';
import type { WorkShopProps } from '../PropsTypes/WorkShopsPropsType';
import { useFormContext } from 'react-hook-form';

export function WorkShop({ id, name, price, capacity, availableSeats }: WorkShopProps) {
    const { register } = useFormContext();
  const isSoldOut = availableSeats === 0;
  return (
    <div className={`workshop-card ${isSoldOut ? 'sold-out' : ''}`}>
      <div className="workshop-info">
        <input type="checkbox" value={id} disabled={isSoldOut} {...register('workshops')}  />
        <div className="workshop-name">
          <div className="workshop-title">
            <h2>{name}</h2>

            {isSoldOut && <span className="sold-out-label">SOLD OUT</span>}
          </div>
          <span>
            {' '}
            capacity: {capacity} , availableSeats: {availableSeats}{' '}
          </span>
        </div>
      </div>
      {isSoldOut ? (
        <span className="workshop-unavailable">Unavailable</span>
      ) : (
        <span className="workshop-price">+ EGP {price}</span>
      )}
    </div>
  );
}
