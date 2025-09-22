import Link from "next/link";
import ProductsList from "./ProductsList";

export default function Home() {
  return (
    <main className="bg-black text-yellow-400 min-h-screen font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-black border-b border-yellow-400 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <img src="/StepUp.png" alt="Logo StepUp" className="w-20 h-auto" />
          <nav className="hidden md:flex gap-6 font-medium text-yellow-400">
            <Link href="/" className="hover:text-white transition">Accueil</Link>
            <Link href="/femme" className="hover:text-white transition">Femme</Link>
            <Link href="/homme" className="hover:text-white transition">Homme</Link>
            <Link href="/enfant" className="hover:text-white transition">Enfant</Link>
            <Link href="/faq" className="hover:text-white transition">FAQ</Link>
          </nav>
        </div>
      </header>

      {/* Bannière promo */}
      <section className="pt-32 pb-12 text-center bg-yellow-400 text-black">
        <h1 className="text-4xl font-bold mb-2">CHAQUE PAS AVEC STYLE</h1>
        <p className="text-lg">Découvrez nos dernières promotions sur les sneakers</p>
      </section>

      {/* Slider marques */}
      <section className="bg-black py-6 border-y border-yellow-400">
        <div className="flex gap-8 overflow-x-auto px-6 text-yellow-400 font-semibold text-lg whitespace-nowrap">
          <span>Adidas</span>
          <span>Nike</span>
          <span>Puma</span>
          <span>New Balance</span>
          <span>Reebok</span>
          <span>Vans</span>
        </div>
      </section>

      {/* Produits */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <ProductsList />
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-400 py-6 text-center text-sm text-yellow-300">
        © {new Date().getFullYear()} StepUp — Tous droits réservés
      </footer>
    </main>
  );
}
