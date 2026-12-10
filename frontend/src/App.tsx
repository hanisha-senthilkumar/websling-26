import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './styles/auth-gate.css';
import AnimatedBackground from './components/AnimatedBackground';
import AuthEntryGate from './components/AuthEntryGate';
import StorybookCursor from './components/StorybookCursor';
import WebSwingTransition from './components/WebSwingTransition';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import EventRegistrationPage from './pages/EventRegistrationPage';

function AppShell() {
  const { user, showTransition, completeTransition } = useAuth();

  if (!user) {
    return <AuthEntryGate />;
  }

  return (
    <>
      <AnimatedBackground />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/register/:eventSlug" element={<EventRegistrationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AnimatePresence>
        {showTransition && (
          <WebSwingTransition
            key="webswing-3d-transition"
            userName={user.firstName}
            onComplete={completeTransition}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <StorybookCursor />
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
