import { Check, ClipboardList, Truck } from "lucide-react";

export default function QuoteList({ quotes, unit }) {
  return (
    <section className="panel quote-panel">
      <div className="panel-title">
        <div>
          <span className="step-label">PRICE COMPARISON</span>
          <h2>Supplier quotes</h2>
        </div>
        <span className="count-pill">{quotes.length} received</span>
      </div>

      {quotes.length ? (
        <div className="quote-list">
          {quotes.map((quote, index) => (
            <article
              className={`quote-row ${index === 0 ? "best-quote" : ""}`}
              key={quote._id}
            >
              <div className="supplier-avatar">
                {quote.supplierName.trim().slice(0, 1).toUpperCase()}
              </div>
              <div className="supplier-main">
                <strong>{quote.supplierName}</strong>
                <span>
                  <Truck size={14} /> {quote.deliveryDays} delivery days
                </span>
              </div>
              <div className="quote-price">
                <strong>₹{Number(quote.unitPrice).toFixed(2)}</strong>
                <span>per {unit}</span>
              </div>
              {index === 0 && (
                <span className="best-label">
                  <Check size={13} /> Best Price
                </span>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-quotes">
          <div className="empty-icon">
            <ClipboardList size={25} />
          </div>
          <strong>No quotes yet</strong>
          <span>Be the first to add a supplier quote using the form.</span>
        </div>
      )}

      <div className="sort-note">
        <Check size={14} /> Quotes are automatically sorted by lowest unit price
      </div>
    </section>
  );
}
