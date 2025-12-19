import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browse from "./pages/Browser";
import Favourite from "./pages/Favourite";
import About from "./pages/About";
import AuthModal from "./components/AuthModal";
import { useState } from "react";

export default function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLoginClick = () => {
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  return (
    <Router>
      <Navbar onLoginClick={handleLoginClick} />

      {showAuthModal && <AuthModal close={closeAuthModal} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

