import React from 'react';
import Plan from '@modules/plans/Plans';
import Seo from '@components/organisms/Seo';

export default function PlansPage() {
  return (
      <React.Fragment>
        <Seo />
  
        <main className='app-container app-container-plans' >
          <Plan />
        </main>
      </React.Fragment>
    );
}