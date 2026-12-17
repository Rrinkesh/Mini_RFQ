import { useEffect, useState } from "react";
import { ArrowRight, Package, ShieldCheck, Truck } from "lucide-react";
import api from "../api";
import Alert from "../components/Alert";
import PageShell from "../components/PageShell";
import ProductCard from "../components/ProductCard";
import RFQTable from "../components/RFQTable";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    Promise.all([api.get("/products"), api.get("/rfqs")])
      .then(([productsRes, rfqsRes]) => {
        setProducts(productsRes.data);
        setRfqs(rfqsRes.data);
      })
      .catch(() => setError("Could not load data. Check that the backend and MongoDB are running."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> SMARTER SOURCING STARTS HERE
          </div>
          <h1>
            Packaging procurement,
            <br />
            <em>made simple.</em>
          </h1>
          <p>
            Find the right packaging. Request competitive quotes. Make confident buying decisions — all in one place.
          </p>
          <a className="button button-light" href="#products">
            Explore products <ArrowRight size={17} />
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="package-box">
            <div className="box-top" />
            <div className="box-front">
              <span>KYPSON</span>
              <Package size={38} strokeWidth={1.3} />
            </div>
            <div className="box-side" />
          </div>
          <div className="floating-chip chip-one">
            <ShieldCheck size={16} /> Verified quotes
          </div>
          <div className="floating-chip chip-two">
            <Truck size={16} /> Better delivery
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / PROCUREMENT DESK</span>
          <span>BUILT FOR BETTER BUSINESS</span>
        </div>
      </section>

      <section className="section" id="products">
        <div className="section-heading">
          <div>
            <div className="eyebrow">WHAT YOU CAN SOURCE</div>
            <h2>Explore packaging products</h2>
            <p>Choose a product and tell suppliers what you need.</p>
          </div>
          <div className="count-pill">
            <Package size={15} /> {products.length} product categories
          </div>
        </div>

        <Alert>{error}</Alert>

        {loading ? (
          <div className="loading">Loading products…</div>
        ) : (
          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>

      <RFQTable rfqs={rfqs} filter={filter} onFilterChange={setFilter} />
    </PageShell>
  );
}
