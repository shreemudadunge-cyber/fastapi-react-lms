import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MyCourses from './pages/MyCourses';
import Login from './pages/Login';
import Register from './pages/Register';

function RequireAuth({ children }) {
  const token = localStorage.getItem('access_token');
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/my"
          element={
            <RequireAuth>
              <MyCourses />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/my" replace />} />
      </Routes>
    </Router>
  );
}
export default App;
