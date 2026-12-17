import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import api from "../api";
import Alert from "../components/Alert";
import PageShell from "../components/PageShell";

export default function RaiseRFQPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    buyerName: "",
    productId: searchParams.get("product") || "",
    quantity: "",
    deliveryCity: "",
    notes: ""
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/products")
      .then(({ data }) => setProducts(data))
      .catch(() => setError("Unable to load products. Please try again."));
  }, []);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");

    const rawQty = form.quantity.trim();
    const quantity = Number(rawQty);

    if (!form.buyerName.trim() || !form.deliveryCity.trim()) {
      return setError("Buyer name and delivery city are required.");
    }
    if (!form.productId) {
      return setError("Please select a product.");
    }
    if (!rawQty || !Number.isInteger(quantity) || quantity <= 0) {
      return setError("Quantity must be a whole number greater than 0.");
    }

    setSaving(true);
    try {
      const { data } = await api.post("/rfqs", {
        ...form,
        buyerName: form.buyerName.trim(),
        deliveryCity: form.deliveryCity.trim(),
        notes: form.notes.trim(),
        quantity
      });
      navigate(`/rfq/${data.rfqId}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create RFQ. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageShell>
      <div className="form-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to products
        </Link>

        <div className="form-layout">
          <div className="form-intro">
            <div className="eyebrow">NEW PROCUREMENT REQUEST</div>
            <h1>
              Raise a
              <br />
              <em>new RFQ.</em>
            </h1>
            <p>
              Share your packaging requirements. Suppliers can then submit their most competitive quotes.
            </p>
            <div className="form-note">
              <ShieldCheck size={19} />
              <span>
                <strong>Simple & transparent</strong>
                <br />
                Your request is saved securely and ready for supplier quotes.
              </span>
            </div>
          </div>

          <form className="panel form-panel" onSubmit={submit} noValidate>
            <div className="panel-title">
              <div>
                <span className="step-label">REQUEST DETAILS · 01</span>
                <h2>Tell us what you need</h2>
              </div>
              <span className="required-note">* Required fields</span>
            </div>

            <Alert>{error}</Alert>

            <div className="field">
              <label htmlFor="buyerName">
                Buyer name <b>*</b>
              </label>
              <input
                id="buyerName"
                name="buyerName"
                value={form.buyerName}
                onChange={update}
                placeholder="e.g. Acme Packaging Pvt. Ltd."
                maxLength="100"
              />
            </div>

            <div className="field">
              <label htmlFor="productId">
                Packaging product <b>*</b>
              </label>
              <div className="select-wrap">
                <select
                  id="productId"
                  name="productId"
                  value={form.productId}
                  onChange={update}
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} · {product.category}
                    </option>
                  ))}
                </select>
                <ChevronDown size={17} />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="quantity">
                  Quantity <b>*</b>
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={form.quantity}
                  onChange={update}
                  placeholder="e.g. 5000"
                />
              </div>
              <div className="field">
                <label htmlFor="deliveryCity">
                  Delivery city <b>*</b>
                </label>
                <input
                  id="deliveryCity"
                  name="deliveryCity"
                  value={form.deliveryCity}
                  onChange={update}
                  placeholder="e.g. Pune"
                  maxLength="80"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="notes">
                Additional notes <span className="optional">(Optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                value={form.notes}
                onChange={update}
                maxLength="255"
                rows="3"
                placeholder="Add size, material, specifications or other details…"
              />
              <small className="field-hint">{form.notes.length}/255 characters</small>
            </div>

            <div className="form-actions">
              <span className="secure-note">
                <ShieldCheck size={15} /> No account required
              </span>
              <button className="button button-primary" disabled={saving}>
                {saving ? "Submitting…" : "Submit RFQ"} <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
