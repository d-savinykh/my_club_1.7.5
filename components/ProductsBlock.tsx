
import React from 'react';
import type { Product } from '../types';
import { motion } from 'framer-motion';

interface ProductsBlockProps {
  products: Product[];
  onBookClick: (productName: string) => void;
  isLoading: boolean;
}

const ProductCard: React.FC<{ product: Product, onBookClick: (name: string) => void }> = ({ product, onBookClick }) => (
    <motion.div 
        className="bg-[var(--card-bg-color)] rounded-2xl overflow-hidden border border-[var(--border-color)] flex flex-col"
        whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
        transition={{ type: 'spring', stiffness: 300 }}
    >
        <div className="aspect-square w-full overflow-hidden">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover"/>
        </div>
        <div className="p-4 flex flex-col flex-grow">
            <h4 className="font-extrabold text-lg text-[var(--text-color-primary)] leading-tight">{product.name}</h4>
            <p className="mt-1 text-indigo-600 font-bold">{product.price}</p>
            <div className="flex-grow" />
            <div className="mt-4">
                <motion.button
                    onClick={() => onBookClick(product.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-indigo-100 text-indigo-700 font-bold text-sm px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors"
                >
                    Оставить заявку
                </motion.button>
            </div>
        </div>
    </motion.div>
);

const ProductSkeleton: React.FC = () => (
    <div className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] flex flex-col animate-pulse">
        <div className="aspect-square w-full bg-gray-200 dark:bg-gray-700"></div>
        <div className="p-4 flex flex-col flex-grow">
            <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            <div className="mt-2 h-5 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            <div className="flex-grow" />
            <div className="mt-4 h-9 w-full bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        </div>
    </div>
);

export const ProductsBlock: React.FC<ProductsBlockProps> = ({ products, onBookClick, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <ProductSkeleton />
        <ProductSkeleton />
        <ProductSkeleton />
      </div>
    );
  }
  
  if (products.length === 0) {
    return <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">Фирменные товары скоро появятся в продаже.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onBookClick={onBookClick} />
      ))}
    </div>
  );
};
