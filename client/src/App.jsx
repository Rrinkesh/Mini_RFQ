import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "./components/PageShell";
import ProductsPage from "./pages/ProductsPage";
import RaiseRFQPage from "./pages/RaiseRFQPage";
import RFQDetailPage from "./pages/RFQDetailPage";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductsPage />} />
      <Route path="/raise-rfq" element={<RaiseRFQPage />} />
      <Route path="/rfq/:id" element={<RFQDetailPage />} />
      <Route
        path="*"
        element={
          <PageShell>
            <div className="not-found">
              <h2>Page not found</h2>
              <Link to="/" className="text-link">
                Return home <ArrowRight size={15} />
              </Link>
            </div>
          </PageShell>
        }
      />
    </Routes>
  );
}

