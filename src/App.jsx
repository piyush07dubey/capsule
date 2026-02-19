import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import SignIn from './components/SignIn';
import SignUp from './components/Signup';
import TimeCapsule from './components/TimeCapsule';
import CreateCapsule from './components/CreateCapsule';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/signin" element={<PageWrapper><SignIn /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><SignUp /></PageWrapper>} />

        {/* The Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <TimeCapsule />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/create" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <CreateCapsule />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />

        {/* Fallback to signin */}
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </AuthProvider>
  );
}


// Simple wrapper for page transitions
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
    transition={{ duration: 0.4, ease: "easeInOut" }}
    className="w-full h-full"
  >
    {children}
  </motion.div>
);

export default App;