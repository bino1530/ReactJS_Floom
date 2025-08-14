import { Product } from "../../data/products";

const BestSeller = () => {
  return (
    <div className="best-seller-container">
      <h1>Best-Selling</h1>
      <div className="best-seller-row row">
        {Product.map((Product) => (
          <div key={Product.id} className="best-seller-col col-lg-3 col-sm-6 col-12 view-show">
            <div className="best-seller-image new">
              <img src={Product.image} alt={Product.name} />
            </div>
            <div className="best-seller-info">
              <p><strong>{Product.name}</strong></p>
              <p>from <strong>{Product.price}$</strong></p>
            </div>
            <hr />
            <div className="best-seller-sales-off">
              <span className="text-blue">Subscribe for 30% off</span>
              <span className="text-blue">from {Product.discountPrice}$</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
