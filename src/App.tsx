import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { About } from './pages/About';
import { Dashboard } from './pages/Dashboard';
import { Evaluation } from './pages/Evaluation';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { SmartSchedule } from './pages/SmartSchedule';
import { Tasks } from './pages/Tasks';
import { TodayPlan } from './pages/TodayPlan';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/smart-schedule" element={<SmartSchedule />} />
            <Route path="/today-plan" element={<TodayPlan />} />
            <Route path="/evaluation" element={<Evaluation />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
