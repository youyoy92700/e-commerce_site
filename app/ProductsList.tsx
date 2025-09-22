'use client';

import { useState, useEffect } from "react";

export interface Product {
  id: number;
  nom: string;
  marque: string;
  genre: string;
  prixNormal: number | null;
  prixPromo: number | null;
  image: string;
}

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch("/api/scrape-products")
      .then(res => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        const maxP = Math.max(...data.map(p => p.prixPromo || p.prixNormal || 0));
        setMaxPrice(maxP);
      });
  }, []);

  const categories = Array.from(new Set(products.map(p => p.genre)));

  const filteredProducts = products.filter(p =>
    (selectedCategory === "Tous" || p.genre === selectedCategory) &&
    (p.prixPromo || p.prixNormal || 0) <= maxPrice &&
    p.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (id: number) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div>
      {/* Recherche */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded shadow bg-black text-yellow-400 border-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400"
        />
      </div>

      {/* Filtres */}
      <div className="flex flex-col md:flex-row justify-center gap-6 mb-6 items-center">
        <div className="flex gap-2 flex-wrap justify-center">
          <button
            className={`px-4 py-2 rounded ${selectedCategory === "Tous" ? "bg-yellow-400 text-black" : "bg-black text-yellow-400 border border-yellow-400"}`}
            onClick={() => setSelectedCategory("Tous")}
          >
            Tous
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`px-4 py-2 rounded ${selectedCategory === cat ? "bg-yellow-400 text-black" : "bg-black text-yellow-400 border border-yellow-400"}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="font-medium">Prix max: </label>
          <input
            type="range"
            min={0}
            max={Math.max(...products.map(p => p.prixPromo || p.prixNormal || 0))}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="accent-yellow-400 cursor-pointer"
          />
          <span className="ml-2 font-semibold">{maxPrice} €</span>
        </div>
      </div>

      {/* Panier flottant */}
      <div className="fixed top-24 right-4 z-50">
        <button
          className="relative px-3 py-1 bg-yellow-400 text-black rounded"
          onClick={() => setCartOpen(prev => !prev)}
        >
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-yellow-400 rounded-full px-2 text-xs font-bold">
              {totalItems}
            </span>
          )}
        </button>

        {cartOpen && (
          <div className="mt-2 w-64 bg-black border border-yellow-400 rounded shadow-lg p-4">
            {totalItems === 0 ? (
              <p className="text-yellow-400 text-center">Panier vide</p>
            ) : (
              Object.entries(cart).map(([id, qty]) => {
                const product = products.find(p => p.id === Number(id));
                if (!product) return null;
                return (
                  <div key={id} className="flex justify-between items-center mb-2 text-yellow-400">
                    <span>{product.nom} x {qty}</span>
                    <button onClick={() => removeFromCart(product.id)} className="text-red-500 text-sm">
                      ❌
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Liste des produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            className="relative bg-black border border-yellow-400 rounded-lg p-4 shadow-lg hover:shadow-xl transition-all"
          >
            {/* Badge promo */}
            {product.prixPromo && (
              <span className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
                Promo
              </span>
            )}

            {/* Image produit */}
            <img
              src={product.image}
              alt={product.nom}
              className="w-full h-64 object-cover rounded mb-4 transform hover:scale-105 transition duration-300"
            />

            {/* Infos produit */}
            <h3 className="text-xl font-bold mb-1">{product.nom}</h3>
            <p className="text-sm text-yellow-300 mb-1">{product.marque}</p>

            {/* Prix */}
            <p className="text-lg font-bold text-yellow-400">
              {product.prixPromo ? (
                <>
                  <span className="line-through text-yellow-300 mr-2">{product.prixNormal} €</span>
                  <span>{product.prixPromo} €</span>
                </>
              ) : (
                <span>{product.prixNormal} €</span>
              )}
            </p>

            {/* Bouton panier */}
            <button
              onClick={() => addToCart(product.id)}
              className="mt-4 w-full py-2 rounded bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition"
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}