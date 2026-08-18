import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import GalleryPage from "./pages/GalleryPage";
import OrderOnline from "./pages/OrderOnline";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/order-online" element={<OrderOnline />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="section container" style={{ textAlign: "center" }}>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" style={{ color: "var(--maroon)", fontWeight: 600 }}>
        Back to Home
      </a>
    </div>
  );
}
