import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import api from "../api";
import Alert from "./Alert";

export default function AddQuoteForm({ rfqId, onQuoteAdded }) {
  const [form, setForm] = useState({ supplierName: "", unitPrice: "", deliveryDays: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const rawPrice = form.unitPrice.trim();
    const rawDays = form.deliveryDays.trim();
    const unitPrice = Number(rawPrice);
    const deliveryDays = Number(rawDays);

    if (!form.supplierName.trim()) {
      return setError("Supplier name is required.");
    }
    if (!rawPrice || !Number.isFinite(unitPrice) || unitPrice <= 0) {
      return setError("Unit price must be greater than 0.");
    }
    if (!rawDays || !Number.isInteger(deliveryDays) || deliveryDays <= 0) {
      return setError("Delivery days must be a whole number greater than 0.");
    }

    setSaving(true);
    try {
      await api.post(`/rfqs/${rfqId}/quotes`, {
        supplierName: form.supplierName.trim(),
        unitPrice,
        deliveryDays
      });
      setForm({ supplierName: "", unitPrice: "", deliveryDays: "" });
      setSuccess("Quote submitted. The comparison below has been updated.");
      await onQuoteAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit quote.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel add-quote-panel" onSubmit={submit} noValidate>
      <div className="panel-title">
        <div>
          <span className="step-label">SUPPLIER RESPONSE · 02</span>
          <h2>Add a quote</h2>
        </div>
      </div>

      <Alert>{error}</Alert>
      {success && (
        <div className="success-alert">
          <Check size={15} /> {success}
        </div>
      )}

      <div className="field">
        <label htmlFor="supplierName">
          Supplier name <b>*</b>
        </label>
        <input
          id="supplierName"
          name="supplierName"
          value={form.supplierName}
          onChange={update}
          placeholder="e.g. PackWell"
          maxLength="100"
        />
      </div>

      <div className="field">
        <label htmlFor="unitPrice">
          Unit price (₹) <b>*</b>
        </label>
        <input
          id="unitPrice"
          name="unitPrice"
          type="number"
          min="0.01"
          step="0.01"
          value={form.unitPrice}
          onChange={update}
          placeholder="e.g. 12.50"
        />
      </div>

      <div className="field">
        <label htmlFor="deliveryDays">
          Delivery days <b>*</b>
        </label>
        <input
          id="deliveryDays"
          name="deliveryDays"
          type="number"
          min="1"
          step="1"
          value={form.deliveryDays}
          onChange={update}
          placeholder="e.g. 7"
        />
      </div>

      <button className="button button-primary full-button" disabled={saving}>
        {saving ? "Submitting…" : "Submit supplier quote"} <ArrowRight size={17} />
      </button>
      <p className="form-footnote">Your quote will be added to the comparison instantly.</p>
    </form>
  );
}
