
import { Route, Routes } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PasswordVault from './pages/PasswordVault';
import CreatePasswordEntry from './pages/CreatePasswordEntry';
import EditPasswordEntry from './pages/EditPasswordEntry';
import Profile from './pages/Profile';

import FakePrize from './pages/simulations/FakePrize';
import FakeVerification from './pages/simulations/FakeVerification';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';

import NotFound from './pages/errors/NotFound';
import Forbidden from './pages/errors/Forbidden';
import ServerError from './pages/errors/ServerError';

function App() {
    return (
        <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Error Pages */}
            <Route path="/403" element={<Forbidden />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="/500" element={<ServerError />} />

            {/* Protected Participant Pages */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/vault" element={<PasswordVault />} />
                <Route path="/vault/create" element={<CreatePasswordEntry />} />
                <Route path="/vault/:id/edit" element={<EditPasswordEntry />} />
                <Route path="/profile" element={<Profile />} />

                {/* Simulation Pages */}
                <Route
                    path="/simulations/fake-prize"
                    element={<FakePrize />}
                />
                <Route
                    path="/simulations/fake-verification"
                    element={<FakeVerification />}
                />
            </Route>

            {/* Protected Admin Pages */}
            <Route element={<AdminProtectedRoute />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
            </Route>

            {/* Catch-All: Invalid Routes */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;
