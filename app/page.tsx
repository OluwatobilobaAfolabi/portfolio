import StatementHero from "./components/StatementHero";
import WaveText from "./components/WaveText";
import Footer from "./components/footer/Footer";
import BottomNav from "./components/BottomNav";

/* The previous home screen is kept in components/Hero.tsx. */
export default function Home() {
  return (
    <>
      <main className="bg-cv-bg">
        <StatementHero />
        <WaveText />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
