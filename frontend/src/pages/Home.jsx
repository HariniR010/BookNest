import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import BookSection from "../components/BookSection";
import NewArrivals from "../components/NewArrivals";
import Publishers from "../components/Publishers";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* FIRST SECTION - KEEP YOUR ORIGINAL HERO */}
      <Hero />

      {/* ALL SECTIONS BELOW HERO GET THE NEW BACKGROUND */}
      <div className="home-library-background">

        <CategorySection />

        <BookSection />

        <NewArrivals />

        <Publishers />

      </div>

      <Footer />
    </>
  );
}

export default Home;