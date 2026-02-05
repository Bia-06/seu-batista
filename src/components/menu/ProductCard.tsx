'use client';

import Image from 'next/image';
import { Product } from '@/types/menu';
import { BadgeGroup } from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden text-left group border border-gray-100 hover:border-red-200"
    >
      <div className="flex p-4 gap-4">
        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="mb-2">
              <BadgeGroup tags={product.tags} size="sm" maxVisible={2} />
            </div>
          )}

          {/* Name */}
          <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors line-clamp-1 text-base">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2">
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                R$ {product.originalPrice!.toFixed(2).replace('.', ',')}
              </span>
            )}
            <span className="text-lg font-bold text-red-600">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {hasDiscount && (
              <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                -{discountPercent}%
              </span>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 96px, 112px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Overlay with + icon */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
