import { Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./Welcome";
import { AuthProvider, useAuth } from "./context/AuthContext";
import StudentHome from "./dashboards/student/StudentHome";
import GraduateHome from "./dashboards/graduate/GraduateHome";
import ProfessionalHome from "./dashboards/workingprofessional/ProfessionalHome";

const ProtectedRoute = ({ children, role }) => {
  const { category } = useAuth();

  if (!category) {
    return <Navigate to="/" replace />;
  }

  if (category !== role) {
    return <Navigate to={`/${category.toLowerCase()}`} replace />;
  }

  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/graduate"
          element={
            <ProtectedRoute role="graduate">
              <GraduateHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/workprofessional"
          element={
            <ProtectedRoute role="workprofessional">
              <ProfessionalHome />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
};

export default App;
