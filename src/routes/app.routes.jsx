import Layout from "../layouts/MainLayout";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home/Home";
import WorkEinvoicing from "../components/WorkEinvoicing";
import Mandatory from "../components/Mandatory";
import ValidEinvoice from "../components/ValidEinvoice";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/uk-e-invoicing-becomes-mandatory-from-april-2029-what-vat-registered-businesses-must-know" element={<Mandatory />} />
        <Route path="/what-is-a-valid-e-invoice-in-the-uk-why-pdf-invoices-will-not-be-compliant-from-2029" element={<ValidEinvoice />} />
        <Route path="/how-uk-e-invoicing-will-work-peppol-access-points-and-system-to-system-exchange-explained" element={<WorkEinvoicing />} />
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
