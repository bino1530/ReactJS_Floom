import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Thêm import ở đầu file

import FilterGroup from '../utils/Filtergroup';
import Navbar from '../components/nav';
import producting1 from "../assets/images/index/plant1.avif";
import producting2 from "../assets/images/index/plant2.avif";
import producting3 from "../assets/images/index/plant3.avif";
import producting4 from "../assets/images/index/plant4.avif";
import producting5 from "../assets/images/index/plant5.avif";

const ProductListPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const navigate = useNavigate(); 
    const categories = [
      { id: 1, name: 'Best Seller' },
      { id: 2, name: 'Roses' },
      { id: 3, name: 'Orchids' },
      { id: 4, name: 'Succulents' },
      { id: 5, name: 'Indoor PLants' },
      { id: 6, name: 'Monstera' },
      { id: 7, name: 'Cactus' },
      { id: 8, name: 'Valentie' },
      { id: 8, name: 'Flowers' },
      { id: 8, name: 'Gifts' },
      { id: 8, name: 'Birthday' },
    ];

    const products = [
      {
        id: 1,
        name: 'Sunflower Bouquet',
        price: 40,
        image: producting1,
      },
      {
        id: 2,
        name: 'Mini Cactus',
        price: 25,
        image: producting2,
      },
      {
        id: 3,
        name: 'Lemon',
        price: 50,
        image: producting3,
      },
      {
        id: 4,
        name: 'Flora',
        price: 50,
        image: producting4,
      },
      {
        id: 5,
        name: 'Teddy Bear',
        price: 50,
        image: producting5,
      },
    ];

    return (
      <>
        <Navbar />
        <main>
          <div className="grid">
            {/* --- Category Tab --- */}
            <div className="scroll-list-layout">
              <div className="scroll-list">
                <div className="button-choose">
                <a
                    href="/all-products"
                    className={activeCategory === 'all' ? 'active' : ''}
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveCategory('all');
                    }}
                    >
                    All
                    </a>
                    {categories.map((cat) => (
                    <a
                        key={cat.id}
                        href={`/category/${cat.id}`}
                        className={activeCategory === cat.id ? 'active' : ''}
                        onClick={(e) => {
                        e.preventDefault();
                        setActiveCategory(cat.id);
                        }}
                    >
                        {cat.name}
                    </a>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid">
            <div className="product-layout">
              <div className="product-layout-row row">
                {/* Sidebar */}
                <div className="product-layout-col col-lg-2 col-sm-12 col-12">
                  <div className="product-sort">
                    <FilterGroup title="Price">
                      <p><input type="checkbox" /> &lt; 20$</p>
                      <p><input type="checkbox" /> 20$ - 50$</p>
                      <p><input type="checkbox" /> 50$ - 100$</p>
                      <p><input type="checkbox" /> 100$ - 200$</p>
                      <p><input type="checkbox" /> &gt; 200$</p>
                    </FilterGroup>

                    <FilterGroup title="Popular">
                      {categories.map((cat) => (
                        <p key={cat.id}><input type="checkbox" /> {cat.name}</p>
                      ))}
                    </FilterGroup>

                    <FilterGroup title="Pet Friendly">
                      <p><input type="checkbox" /> Yes</p>
                    </FilterGroup>

                    <FilterGroup title="Air Cleaner">
                      <p><input type="checkbox" /> Yes</p>
                    </FilterGroup>

                    <FilterGroup title="Add on">
                      <p><input type="checkbox" /> Yes</p>
                    </FilterGroup>
                  </div>
                </div>
                {/* Main product area */}
                <div className="product-layout-col col-lg-10 col-sm-12 col-12">
                  <div className="product-main-row row g-4">
                  {products.map((pd) => (
                    <div className="product-main-col col-lg-4 col-sm-6 col-12" key={pd.id}>
                        <div className="product-image">
                        <img
                            src={pd.image}
                            onClick={() => navigate(`/product/${pd.id}`)}
                            alt={pd.name}
                        />
                        </div>
                        <div className="product-info">
                        <p className="product-name">{pd.name}</p>
                        <p className="product-price1">From <strong>{pd.price}$</strong></p>
                        </div>
                        <div className="product-price">
                        <p className="subcribe">Subscribe for 30% off</p>
                        <p className="product-price1">From <strong>{(pd.price * 0.7).toFixed(2)}$</strong></p>
                        </div>
                    </div>
                    ))}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </>
    );
};

export default ProductListPage;
