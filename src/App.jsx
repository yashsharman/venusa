import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import BestSellersSection from "./components/BestSellersSection";
import FounderSection from "./components/FounderSection";
import HeroSection from "./components/HeroSection";
import ReviewsSection from "./components/ReviewsSection";
import ShopPage from "./components/ShopPage";

function HomePage() {
  return (
    <>
      <HeroSection />
      <BestSellersSection />
      <ReviewsSection />
      <FounderSection />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-surface font-sans text-primary fade-in">
      <Header />
      <main>
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<ShopPage />} path="/shop" />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
