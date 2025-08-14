  import ReactDOM from "react-dom/client";
import Home from "./pages/Home"
import Shop from './pages/Shop'
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import About from "./pages/About";
import "./style/style.scss"
import "./style/bass.scss"
import "./style/login.scss"
import "./style/shop-product.scss"
import "./style/shop-product-main.scss"
import "./style/subcriptions.scss"
import "./style/contact.scss"
import "./style/About.scss"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from "./pages/Signup";
import ProductMain from "./pages/Shop-ProductMain";
import Subscription from "./pages/subscription";

function App() {
  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<SignUp />} />
        <Route path="/product/:id" element={<ProductMain />} />
        <Route path="/Subscription" element={<Subscription />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </Router>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
