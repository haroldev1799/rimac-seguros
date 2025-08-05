import './plan-card.scss';
import iconHome from '@themes/icons/home.svg';
import type { IPlan } from '@modules/plans/interfaces/IPlan.interface';

interface IProps {
  plan: IPlan,
  setPlanSelected: (
    state: IPlan,
    cb?: ((p: IPlan | null) => void) | undefined
  ) => void;
  onChangePlan: (position: number) => void
}

function PlanCard(props: IProps) {
  const plan: IPlan = props.plan;
  const setPlanSelected = props.setPlanSelected;

  const selectPlan = (data: IPlan) => {
    props.onChangePlan(2);
    setPlanSelected(data);
  };

  return (
    <div className="quote__select-card-pl quote__select-card-2">
        <div className="select-card__image">
            <div className="select-card__head">
                {plan.name}
                <div className="select-card__cost">
                    <div className="select-card__cost-title">COSTO DEL PLAN</div>
                    <div className="select-card__cost-amount">$ {plan.price} al mes</div>
                </div>    
            </div>
            <img src={iconHome} height={50} width={50} alt="Home" />
        </div>
        <hr className="select-card__hr"/>
        <div className="select-card__description">
            <ul>
                {plan.description.map((model: any, i: any) => {  
                    return (<li key={i}>{model}</li>) 
                })}
            </ul>
        </div>
        <div className="select-card__button">
            <button onClick={() => selectPlan(plan)}>Seleccionar Plan</button>
        </div>
    </div>
  );
}

export default PlanCard;