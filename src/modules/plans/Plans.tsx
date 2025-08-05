import './Plans.scss';
import backButton from '../../themes/icons/back-button.svg';
import stepper1 from '../../themes/icons/stepper-1.svg';
import stepper2 from '../../themes/icons/stepper-2.svg';
import Step1 from './components/step-1/step-1';
import Step2 from './components/step-2/step-2';
import { PlanService } from './services/plan.service';
import type { IPlanResponse } from './interfaces/IPlan.interface';
import { useQuery } from '@tanstack/react-query';
import { usePlans } from './hooks/usePlan';
import { useState } from 'react';

export default function Plans() {

  const [pos, setPos] = useState(1);

  const { state } = usePlans();

  const changeStep = (a: number) => {
    console.log('gaaa1  ', a)
    setPos(a);
    console.log('gaaa2  ', pos)
    const step = document.getElementsByClassName('step');
    Array.from(step).forEach((el) => {
      el.classList.remove('show');
    });
    const stepSelect = document.getElementsByClassName('step__' + a)[0];
    stepSelect.classList.add('show');

    const breadcrumStep = document.getElementsByClassName('breadcrum__step');
    Array.from(breadcrumStep).forEach((el) => {
      el.classList.add('inactive');
    });
    const breadcrumStepSelect = document.getElementsByClassName('breadcrum__step-' + a)[0];
    breadcrumStepSelect.classList.remove('inactive');
  };

  const onChangePlan = (position: number) => {
    changeStep(position);
  }

  const { data: plans } = useQuery<
    IPlanResponse,
    Error,
    IPlanResponse,
    ['plans']
  >({
    queryKey: ['plans'],
    queryFn : () => PlanService().getPlan(),
  });

  return (
    <div className="planes">
      <div className="breadcrum breadcrum__desktop">
        <div className="breadcrum__step breadcrum__step-1" onClick={() => changeStep(1)}>
          <button>1</button>
          <span>Planes y coberturas</span>
        </div>
        <div className="breadcrum__divide">---</div>
        <div className="breadcrum__step breadcrum__step-2 inactive" onClick={() => changeStep(2)}>
          <button>2</button>
          <span>Resumen</span>
        </div>
      </div>
      <div className="breadcrum breadcrum__movil">
        {pos == 2 && <img src={backButton} onClick={() => changeStep(1)} alt="backButton" />}
        <div className="breadcrum-stepper">
          {pos == 1 ? (
            <span className="breadcrum-stepper-1 stepper show"> PASO 1 DE 2  <img className="inline-b" src={stepper1} alt="stepper1" /></span>
          ) : (
            <span className="breadcrum-stepper-2 stepper"> PASO 2 DE 2  <img className="inline-b" src={stepper2} alt="stepper2" /></span>
          )}
        </div>
      </div>
      <div className="step step__1 show">
        <Step1 plan={plans?.list ?? []} setPlanSelected={state.setSelectedPlan} onChangePlan={onChangePlan} />
      </div>
      <div className="step step__2">
        <Step2 key={123} selectedPlan={state.selectedPlan} onChangePlan={onChangePlan}/>
      </div>
    </div>
  );
}