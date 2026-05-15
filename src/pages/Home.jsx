import React, { useState } from "react";
import { useId } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const Home = () => {
  const [imageError, setImageError] = useState(false);
  const sectionId = useId();
  const { products, loading, error } = useProducts();
  const featured = products.length ? products[0] : null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12 max-w-3xl">
        <p className="text-xs tracking-widest uppercase mb-3 text-neutral-500">
          Welcome to april.
        </p>
        <h1 className="text-5xl md:text-6xl font-serif font-semibold tracking-tight mb-4">
          Modern wardrobe essentials for every moment.
        </h1>
        <p className="text-base leading-8 text-neutral-600 dark:text-neutral-300 mb-8">
          Discover carefully curated pieces that define quiet luxury and
          conscious styling.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/shop"
            className="bg-dried-thyme text-champagne py-3 px-6 uppercase text-xs tracking-widest hover:bg-opacity-90 transition-colors"
          >
            Shop the collection
          </Link>
          <Link
            to="/add-product"
            className="border border-dried-thyme text-dried-thyme py-3 px-6 uppercase text-xs tracking-widest hover:bg-bisque transition-colors"
          >
            Add product
          </Link>
        </div>
      </div>

      <div
        id={sectionId}
        className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start"
      >
        <div className="space-y-4">
          <p className="uppercase tracking-[0.35em] text-xs text-neutral-500">
            Featured storefront
          </p>
          <h2 className="text-4xl font-serif">Currently in view</h2>
          <p className="text-sm text-neutral-500 leading-7">
            Manage your inventory with a seamless admin experience and keep the
            shop updated with the latest pieces.
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-sm text-neutral-500">
            <div>
              <span className="block uppercase tracking-widest text-[10px] mb-2">
                Products
              </span>
              <strong className="text-2xl">{products.length}</strong>
            </div>
            <div>
              <span className="block uppercase tracking-widest text-[10px] mb-2">
                Status
              </span>
              <strong className="text-2xl">
                {loading ? "Loading..." : error ? "Offline" : "Online"}
              </strong>
            </div>
          </div>
        </div>

        {featured ? (
          <article className="rounded-3xl overflow-hidden bg-gradient-to-br from-bisque to-blush p-6">
            <div className="w-full h-72 bg-gradient-to-br from-bisque/50 to-blush/50 rounded-3xl overflow-hidden mb-4 flex items-center justify-center">
              {featured.image && !imageError ? (
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                  loading="lazy"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="text-neutral-400">
                  <p className="text-xs">Image unavailable</p>
                </div>
              )}
            </div>
            <div className="space-y-3">
              <p className="uppercase tracking-[0.35em] text-[10px] text-neutral-500">
                Featured
              </p>
              <h3 className="text-3xl font-serif">{featured.name}</h3>
              <p className="text-sm text-neutral-500 leading-7">
                {featured.description}
              </p>
              <div className="flex items-center justify-between text-sm font-medium border-t border-bisque pt-4">
                <span>${featured.price.toFixed(2)}</span>
                <span className="uppercase tracking-[0.35em] text-xs text-neutral-500">
                  {featured.category}
                </span>
              </div>
            </div>
          </article>
        ) : (
          <div className="rounded-3xl p-8 bg-bisque/70">
            No featured product available yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default Home;
