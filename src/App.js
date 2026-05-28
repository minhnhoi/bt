import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";

import Departments from "./pages/Departments";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/departments" replace />} />

        <Route
          path="/departments"
          element={
            <Layout>
              <Departments />
            </Layout>
          }
        />

        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />

        <Route path="*" element={<Navigate to="/departments" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
