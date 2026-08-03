import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <Header />
      <main className="main-content">
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}

export default Home;