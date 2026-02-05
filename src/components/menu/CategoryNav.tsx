'use client';

import { useRef, useEffect } from 'react';
import { Category } from '@/types/menu';

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function CategoryNav({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryNavProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  // Scroll active category into view
  useEffect(() => {
    if (activeRef.current && navRef.current) {
      const nav = navRef.current;
      const button = activeRef.current;
      const navRect = nav.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();

      const scrollLeft =
        button.offsetLeft - navRect.width / 2 + buttonRect.width / 2;
      nav.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto">
        <div
          ref={navRef}
          className="flex overflow-x-auto scrollbar-hide gap-2 px-4 py-3"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories
            .filter((cat) => cat.active)
            .sort((a, b) => a.order - b.order)
            .map((category) => {
              const isActive = category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  ref={isActive ? activeRef : null}
                  onClick={() => onCategoryChange(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.icon && <span>{category.icon}</span>}
                  {category.name}
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}
