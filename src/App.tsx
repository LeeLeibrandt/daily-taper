import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/layout';
import { HomePage } from './pages/home/HomePageV2';
import { ShopPage } from './pages/shop/ShopPageV2';
import { ProductPage } from './pages/product/ProductPageV2';
import { SizeGuidePage } from './pages/size-guide/SizeGuidePageV2';
import { AboutPage } from './pages/about/AboutPageV2';
import { ContactPage } from './pages/contact/ContactPageV2';
import { NotFoundPage } from './pages/not-found/NotFoundPageV2';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
