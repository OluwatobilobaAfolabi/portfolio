import type { Metadata } from "next";
import BottomNav from "../components/BottomNav";
import Footer from "../components/footer/Footer";
import SelectedWorks from "../components/SelectedWorks";

export const metadata: Metadata = {
  title: "Selected Works — Afolabi Oluwatobiloba",
  description:
    "Case studies and projects by Afolabi Oluwatobiloba: Divest, Cardplug, Viciad, Bitcoin Transcripts, Bitsacco and Zeus Wallet.",
};

export default function Projects() {
  return (
    <div className="min-h-screen bg-cv-bg">
      <main className="border-b border-cv-line px-6 pt-12 pb-20 lg:pt-16 lg:pb-28">
        <SelectedWorks />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
