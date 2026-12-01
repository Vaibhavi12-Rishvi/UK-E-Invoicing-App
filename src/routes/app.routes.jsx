import Layout from "../layouts/MainLayout";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home/Home";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        {/* Old section URLs redirect to the matching anchor on the home page */}
        <Route path="/why-us" element={<Navigate to="/#why-us" replace />} />
        <Route path="/services" element={<Navigate to="/#services" replace />} />
        <Route path="/integration" element={<Navigate to="/#integration" replace />} />
        <Route path="/resources" element={<Navigate to="/#insights" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
