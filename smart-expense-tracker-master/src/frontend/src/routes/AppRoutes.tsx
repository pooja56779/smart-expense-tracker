import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from '../shared/layouts/MainLayout';
import Dashboard from '../modules/dashboard/Dashboard';
import ExpensePage from '../modules/expense/ExpensePage';

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='expenses' element={<ExpensePage />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
