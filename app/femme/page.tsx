// app/femme/page.tsx
import Link from "next/link";
import ProductsList from "../ProductsList";

export default function FemmePage() {
  return (
    <main className="bg-black text-yellow-400 min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-black border-b border-yellow-400 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <img src="/StepUp.png" alt="Logo StepUp" className="w-20 h-auto" />
          <nav className="hidden md:flex gap-6 font-medium text-yellow-400">
            <Link href="/" className="hover:text-white transition">Accueil</Link>
            <Link href="/femme" className="hover:text-white transition underline">Femme</Link>
            <Link href="/homme" className="hover:text-white transition">Homme</Link>
            <Link href="/enfant" className="hover:text-white transition">Enfant</Link>
            <Link href="/faq" className="hover:text-white transition">FAQ</Link>
          </nav>
        </div>
      </header>

      {/* Bannière catégorie */}
      <section className="pt-32 pb-12 text-center bg-yellow-400 text-black">
        <h1 className="text-4xl font-bold mb-2">Collection Femme</h1>
        <p className="text-lg">Sneakers, style et confort — pour chaque pas</p>
      </section>

      {/* Produits filtrés */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <ProductsList genre="Femme" />
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-400 py-6 text-center text-sm text-yellow-300">
        © {new Date().getFullYear()} StepUp — Tous droits réservés
      </footer>
    </main>
  );
}