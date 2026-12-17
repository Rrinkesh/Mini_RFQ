import { Link } from "react-router-dom";
import { ArrowRight, Package, Plus } from "lucide-react";

export default function ProductCard({ product, index }) {
  return (
    <article className="product-card">
      <div className={`product-visual visual-${index % 5}`}>
        <span className="product-index">0{index + 1}</span>
        <Package size={43} strokeWidth={1.25} />
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <span>Unit: {product.unit}</span>
          <Link
            className="icon-link"
            to={`/raise-rfq?product=${product._id}`}
            aria-label={`Raise RFQ for ${product.name}`}
          >
            <Plus size={18} />
          </Link>
        </div>
      </div>

      <Link className="card-action" to={`/raise-rfq?product=${product._id}`}>
        Raise RFQ <ArrowRight size={15} />
      </Link>
    </article>
  );
}
