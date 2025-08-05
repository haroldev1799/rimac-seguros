import React from 'react';
import Quotes from '@modules/quotes/Quotes';
import Seo from '@components/organisms/Seo';

export default function QuotePage() {

  return (
    <React.Fragment>
      <Seo />

      <main className='app-container'>
        <Quotes />
      </main>
    </React.Fragment>
  );
}