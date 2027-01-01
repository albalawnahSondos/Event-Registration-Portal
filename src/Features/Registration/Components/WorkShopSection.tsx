import '../Styles/WorkShop.css';
import { WorkShop } from '../Components/WorkShop';
import { useEventData } from '../../../Data/eventStorage';
import { useFormContext } from 'react-hook-form';
export function WorkShopSection() {
  const { workshops } = useEventData();
  const {
    formState: { errors },
  } = useFormContext();
  return (
    <>
      <div className="card-info">
        <div className="card-header">
          <h2 className="crade-title">3. WorksShops</h2>
          <span>Optional add-on practical tracks</span>
        </div>

        <div className="workShop-section">
          {workshops.map((workshop) => (
            <WorkShop key={workshop.id} {...workshop} />
          ))}
        </div>
        {errors.workshops && (
          <p className="field-error" role="alert">
            {String(errors.workshops.message)}
          </p>
        )}
      </div>
    </>
  );
}
