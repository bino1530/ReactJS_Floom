// ProductMain.js
import { useParams } from 'react-router-dom';
import producting1 from "../assets/images/index/plant1.avif";
import producting2 from "../assets/images/index/plant2.avif";
import producting3 from "../assets/images/index/plant3.avif";
import producting4 from "../assets/images/index/plant4.avif";
import producting5 from "../assets/images/index/plant5.avif";
import Navbar from '../components/nav';
import Footer from '../components/footer';
import QuantitySelector from '../utils/quanity'; 
const products = [
  { id: 1, name: 'Sunflower Bouquet', price: 40, image: producting1 },
  { id: 2, name: 'Mini Cactus', price: 25, image: producting2 },
  { id: 3, name: 'Lemon', price: 50, image: producting3 },
  { id: 4, name: 'Flora', price: 50, image: producting4 },
  { id: 5, name: 'Teddy Bear', price: 50, image: producting5 },
];

const ProductMain = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  const handleQuantityChange = (newQuantity) => {
    console.log('New Quantity:', newQuantity); // Bạn có thể xử lý số lượng mới ở đây
  };

  if (!product) return <div>Product not found</div>;

  return (
    <main>
      <Navbar />
      <div className="grid">
        <div className="shopping-layout-row row">
          <div className="shopping-image-col col-lg-6 col-12">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="shopping-content-col col-lg-6 col-12">
            <div className="shopping-topic">
              <h1>{product.name}</h1>
              <p>Price: {product.price}$</p>
              <p>Description here...</p>
            </div>

            {/* Sử dụng QuantitySelector */}
            <QuantitySelector initialQuantity={1} onChange={handleQuantityChange} />

            <div className="add-to-cart">Add to Cart</div>

            <div className="subcriptions">
              <ul className="subcriptions-content">
                <li>Free delivery on orders over $50</li>
                <li>30% discount when subscribing</li>
                <li>Easy return policy within 7 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default ProductMain;
