import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { loadAbout, loadBlogPost, loadContact, loadNotFound, loadPlantCare, loadShop } from './routes';

// Home is the main landing page, so it ships in the entry bundle (no extra round trip
// before the hero renders). Secondary pages load on demand; see routes.ts for prefetching.
const Shop = lazy(loadShop);
const PlantCare = lazy(loadPlantCare);
const About = lazy(loadAbout);
const Contact = lazy(loadContact);
const BlogPost = lazy(loadBlogPost);
const NotFound = lazy(loadNotFound);

export default function App() {
  return (
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="plant-care" element={<PlantCare />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="blog/:slug" element={<BlogPost />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </WishlistProvider>
    </ToastProvider>
  );
}
