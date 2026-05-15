import React, { useState } from "react";
import { ShoppingBag, Edit3 } from "lucide-react";

const ProductCard = ({ product, addToCart, onEdit }) => {
  const [imageError, setImageError] = useState(false);
  const isSale = product.price < 300 && product.price > 200;
  const isNew = product.rating >= 4.5;

  const placeholderBg = "bg-gradient-to-br from-bisque to-blush";

  return (
    <div className="group flex flex-col h-full relative">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {isSale && (
          <span className="bg-antique-rose text-white text-[10px] font-bold tracking-widest px-2 py-1 uppercase">
            Sale
          </span>
        )}
        {isNew && !isSale && (
          <span className="bg-blush text-dried-thyme text-[10px] font-bold tracking-widest px-2 py-1 uppercase">
            New
          </span>
        )}
      </div>

      <div className={`relative aspect-[4/5] overflow-hidden ${imageError ? placeholderBg : 'bg-bisque/20'} mb-4 group-hover:opacity-90 transition-opacity flex items-center justify-center`}>
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full"
            onError={() => setImageError(true)}
            loading="lazy"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="text-center text-neutral-400 px-4">
            <p className="text-xs">Image unavailable</p>
          </div>
        )}

        <button
          onClick={() => addToCart(product)}
          data-testid={`product-${product.id}`}
          className="absolute bottom-4 right-4 bg-champagne text-dried-thyme p-3 rounded hover:bg-dried-thyme hover:text-champagne transition-colors shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-200"
          title="Add to Cart"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>

        {onEdit && (
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
            title="Edit product"
          >
            <Edit3 className="w-4 h-4 text-neutral-700" />
          </button>
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-sm font-medium leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-auto">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
