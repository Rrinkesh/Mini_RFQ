import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../api";
import AddQuoteForm from "../components/AddQuoteForm";
import Alert from "../components/Alert";
import PageShell from "../components/PageShell";
import QuoteList from "../components/QuoteList";

export default function RFQDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  async function loadRFQ() {
    try {
      const response = await api.get(`/rfqs/${id}`);
      setData(response.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load this RFQ.");
    }
  }

  useEffect(() => {
    loadRFQ();
  }, [id]);

  if (error && !data) {
    return (
      <PageShell>
        <div className="not-found">
          <Alert>{error}</Alert>
          <Link to="/" className="button button-primary">
            Back to products
          </Link>
        </div>
      </PageShell>
    );
  }

  if (!data) {
    return (
      <PageShell>
        <div className="loading">Loading RFQ…</div>
      </PageShell>
    );
  }

  const { rfq, quotes } = data;

  return (
    <PageShell>
      <div className="detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to all requests
        </Link>

        <div className="detail-header">
          <div>
            <div className="eyebrow">PROCUREMENT REQUEST · RFQ</div>
            <h1>{rfq.product?.name}</h1>
            <p>Compare supplier offers and find the best fit for your requirement.</p>
          </div>
          <span className="rfq-id">RFQ #{String(rfq._id).slice(-6).toUpperCase()}</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span>BUYER</span>
            <strong>{rfq.buyerName}</strong>
            <small>Request owner</small>
          </div>
          <div className="stat-card">
            <span>QUANTITY</span>
            <strong>
              {Number(rfq.quantity).toLocaleString("en-IN")} <small>{rfq.product?.unit}</small>
            </strong>
            <small>Required quantity</small>
          </div>
          <div className="stat-card">
            <span>DELIVERY CITY</span>
            <strong>{rfq.deliveryCity}</strong>
            <small>Ship-to location</small>
          </div>
          <div className="stat-card">
            <span>SUPPLIER QUOTES</span>
            <strong>{quotes.length}</strong>
            <small>Offers received</small>
          </div>
        </div>

        {rfq.notes && (
          <div className="notes-box">
            <strong>Additional notes</strong>
            <p>{rfq.notes}</p>
          </div>
        )}

        <div className="detail-columns">
          <QuoteList quotes={quotes} unit={rfq.product?.unit} />
          <AddQuoteForm rfqId={id} onQuoteAdded={loadRFQ} />
        </div>
      </div>
    </PageShell>
  );
}
