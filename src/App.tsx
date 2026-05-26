import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Layout
from "./components/Layout";

import Dashboard
from "./pages/Dashboard";

import Hierarchy
from "./pages/Hierarchy";

import Projects
from "./pages/Projects";

import Reports
from "./pages/Reports";

import Settings
from "./pages/Settings";

import RecentModification
from "./pages/RecentModification";

import Login
from "./pages/Login";

import Register
from "./pages/Register";

import VerifyOtp
from "./pages/VerifyOtp";

/* Protected Route */

const ProtectedRoute = ({
  children,
}: any) => {

  const user =
    localStorage.getItem(
      "user"
    );

  if(!user){

    return (
      <Navigate
        to="/login"
      />
    );

  }

  return children;

};

function App() {

  return (

    <Routes>

      {/* Login */}

      <Route
        path="/login"
        element={<Login />}
      />

      {/* Register */}

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Verify OTP */}

      <Route
        path="/verify-otp"
        element={<VerifyOtp />}
      />

      {/* Dashboard */}

      <Route
        path="/"

        element={

          <ProtectedRoute>

            <Layout>

              <Dashboard />

            </Layout>

          </ProtectedRoute>

        }
      />

      {/* Hierarchy */}

      <Route
        path="/hierarchy"

        element={

          <ProtectedRoute>

            <Layout>

              <Hierarchy />

            </Layout>

          </ProtectedRoute>

        }
      />

      {/* Projects */}

      <Route
        path="/projects"

        element={

          <ProtectedRoute>

            <Layout>

              <Projects />

            </Layout>

          </ProtectedRoute>

        }
      />

      {/* Reports */}

      <Route
        path="/reports"

        element={

          <ProtectedRoute>

            <Layout>

              <Reports />

            </Layout>

          </ProtectedRoute>

        }
      />

      {/* Settings */}

      <Route
        path="/settings"

        element={

          <ProtectedRoute>

            <Layout>

              <Settings />

            </Layout>

          </ProtectedRoute>

        }
      />

      {/* Recent Modifications */}

      <Route
        path="/recent"

        element={

          <ProtectedRoute>

            <Layout>

              <RecentModification />

            </Layout>

          </ProtectedRoute>

        }
      />

    </Routes>

  );

}

export default App;