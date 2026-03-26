import { useState } from "react";
import ComingSoonModal from "./ComingSoonModal";
import Hero from "./sections/Hero";
import HowItWorks from "./sections/HowItWorks";
import Simulator from "./sections/Simulator";
import Pricing from "./sections/Pricing";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="min-h-screen bg-white text-slate-950">
        <main>
          <Hero onOpenModal={openModal} />
          <Simulator />
          <HowItWorks />
          <Pricing onOpenModal={openModal} />
        </main>

        <footer className="bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>Bank-level Encryption</p>
            <p>© 2026 GasBack</p>
          </div>
        </footer>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}