import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import QuotePage from '../pages/QuotePage';
import PlansPage from '../pages/PlansPage';
import Layout from '@shared/components/organisms/Layout/layout';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Layout />}>
          <Route path='/' element={<QuotePage />} />

          <Route path='/plans/*' element={<PlansPage />} />
        </Route>

        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </BrowserRouter>
  );
}