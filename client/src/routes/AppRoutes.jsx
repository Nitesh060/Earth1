import { Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import GuestRoute from '@/components/common/GuestRoute';
import Home from '@/pages/Home';
import Login from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import FarmersList from '@/pages/farmers/FarmersList';
import FarmerDetail from '@/pages/farmers/FarmerDetail';
import NotFound from '@/pages/NotFound';
import { STAFF_ROLES } from '@/utils/constants';

/**
 * AppRoutes
 * ---------
 * The app shell (MainLayout) is behind ProtectedRoute — signed-out users
 * land on /login. /login and /signup sit behind GuestRoute so a signed-in
 * user can't navigate back to them. /farmers/* additionally requires a
 * staff role — a FARMER-role account (reserved for a future farmer-facing
 * surface) is redirected to "/" rather than seeing this console.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route element={<ProtectedRoute allowedRoles={STAFF_ROLES} />}>
            <Route path="/farmers" element={<FarmersList />} />
            <Route path="/farmers/:id" element={<FarmerDetail />} />
          </Route>
        </Route>
      </Route>

      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
