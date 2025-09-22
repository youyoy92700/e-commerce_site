// app/api/scrape-products/route.ts
import type { NextRequest } from "next/server";
import * as cheerio from "cheerio";

export interface ScrapedProduct {
  id: number;
  nom: string;
  marque: string;
  genre: string;
  prixNormal: number | null;
  prixPromo: number | null;
  image: string;
}

export async function GET() {
  const res = await fetch("https://www.courir.com/fr/c/chaussures/");
  const html = await res.text();
  const $ = cheerio.load(html);

  const products: ScrapedProduct[] = [];
  let idCounter = 1;

  $(".product__tile.js-product-tile").each(function () {
    const produit: ScrapedProduct = {
      id: idCounter++,
      image:
        $(this).find("img").attr("data-frz-src") ||
        $(this).find("img").attr("data-src") ||
        $(this).find("img").attr("src") ||
        "",
      marque: $(this).find(".js-product-name_brand").text().trim() || "Inconnu",
      nom: $(this).find(".js-product-name_product").text().trim() || "Sans nom",
      genre: $(this).find(".product_gender").text().trim() || "Non spécifié",
      prixNormal: $(this).find(".js-product__default-price").attr("data-value")
        ? Number($(this).find(".js-product__default-price").attr("data-value"))
        : null,
      prixPromo: $(this).find(".js-product__promotional-price").attr("data-value")
        ? Number($(this).find(".js-product__promotional-price").attr("data-value"))
        : null,
    };
    products.push(produit);
  });

  return new Response(JSON.stringify(products), {
    headers: { "Content-Type": "application/json" },
  });
}
