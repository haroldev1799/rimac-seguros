import './Quotes.scss';
import QuoteForm from '@modules/quotes/components/QuoteForm/QuoteForm';

import blurleft from '@themes/img/blur-asset-left.png';
import blurleft2 from '@themes/img/blur-asset-left2.png';
import blur from '@themes/img/blur-asset.png';
import blur1 from '@themes/img/blur-asset1.png';

export default function Quotes() {

  return (
    <>
      <section className='quotes'>
        <QuoteForm />
        <img className="absolute right-0 top-0 select-none hide-for-mobile" src={blur} />
        <img className="absolute right-0 top-0 select-none hide-for-desktop" src={blur1} />
        <img className="absolute left-0 bottom-0 select-none hide-for-mobile" src={blurleft} />
        <img className="absolute left-0 bottom-0 select-none hide-for-desktop h-60" src={blurleft2} />

        {/* {plans.map((p) => (
          <PlanCard key={p.id} plan={p} />
        ))} */}
      </section>
    </>
  );
}