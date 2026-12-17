import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Package, Search } from "lucide-react";

export default function RFQTable({ rfqs, filter, onFilterChange }) {
  const visibleRfqs = rfqs.filter((rfq) =>
    `${rfq.product?.name || ""} ${rfq.buyerName} ${rfq.deliveryCity}`
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

  return (
    <section className="section rfq-section" id="rfq-list">
      <div className="section-heading rfq-heading">
        <div>
          <div className="eyebrow">LIVE PROCUREMENT ACTIVITY</div>
          <h2>Recent RFQ requests</h2>
          <p>Explore requests and compare supplier offers.</p>
        </div>
        <label className="search-box">
          <Search size={17} />
          <input
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            placeholder="Search RFQs or city…"
          />
        </label>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>PRODUCT</th>
              <th>BUYER</th>
              <th>DELIVERY CITY</th>
              <th>QUOTES</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visibleRfqs.map((rfq) => (
              <tr key={rfq._id}>
                <td>
                  <div className="table-product">
                    <span className="table-icon">
                      <Package size={17} />
                    </span>
                    <strong>{rfq.product?.name || "Product"}</strong>
                  </div>
                </td>
                <td>{rfq.buyerName}</td>
                <td>
                  <span className="city-label">{rfq.deliveryCity}</span>
                </td>
                <td>
                  <span className="quote-count">{rfq.quoteCount} quotes</span>
                </td>
                <td>
                  <Link className="view-link" to={`/rfq/${rfq._id}`}>
                    View details <ArrowRight size={14} />
                  </Link>
                </td>
              </tr>
            ))}

            {!visibleRfqs.length && (
              <tr>
                <td colSpan="5" className="empty-cell">
                  <ClipboardList size={24} />
                  <strong>{rfqs.length ? "No matching RFQs" : "No RFQs yet"}</strong>
                  <span>
                    {rfqs.length
                      ? "Try another search term."
                      : "Your newly created requests will appear here."}
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-foot">
        <span>
          Showing {visibleRfqs.length} of {rfqs.length} requests
        </span>
        <Link to="/raise-rfq" className="text-link">
          Create a new request <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
