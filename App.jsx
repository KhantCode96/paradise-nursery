import { Link, Navigate, Route, Routes } from 'react-router-dom';
import AboutUs from './AboutUs.jsx';
import CartItem from './CartItem.jsx';
import ProductList, { ShopLayout } from './ProductList.jsx';
import './App.css';

function Home() {
  return (
    <main>
      <section className="landing-page" aria-labelledby="home-title">
        <div className="landing-content">
          <h1 id="home-title">Paradise Nursery</h1>
          <p>Find a houseplant for your windowsill, desk, or favorite corner.</p>
          <Link className="button hero-button" to="/plants" role="button">Get Started</Link>
        </div>
      </section>
      <AboutUs />
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route element={<ShopLayout />}>
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
