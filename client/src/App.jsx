import { Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, SignIn, RedirectToSignIn } from '@clerk/clerk-react';
import HomePage from './Pages/HomePage';

function App() {
  return (
    <Routes>
      {/* Public route → Sign in */}
      <Route
        path="/"
        element={
          <SignedIn>
            <Navigate to="/home" />
          </SignedIn>
        }
      />
      
      {/* Login page */}
      <Route
        path="/login"
        element={
          <SignedOut>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
              <SignIn routing="path" path="/login" />
            </div>
          </SignedOut>
        }
      />

      {/* Protected home page */}
      <Route
        path="/home"
        element={
          <SignedIn>
            <HomePage />
          </SignedIn>
        }
      />

      {/* Catch-all → redirect to login */}
      <Route path="*" element={<RedirectToSignIn />} />
    </Routes>
  );
}

export default App;
