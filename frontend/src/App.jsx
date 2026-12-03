import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AnimatedBackground from './components/AnimatedBackground';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import EventRegistrationPage from './pages/EventRegistrationPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedBackground />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/register/:eventSlug" element={<EventRegistrationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
