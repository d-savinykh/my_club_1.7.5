


import React from 'react';
import type { Price } from '../types';
import { motion } from 'framer-motion';

interface PricingBlockProps {
  prices: Price[];
  isLoading: boolean;
}

const PriceSkeleton: React.FC = () => (
    <div className="rounded-2xl p-6 border border-[var(--border-color)] bg-[var(--card-bg-color)] animate-pulse">
        <div className="h-6 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="mt-3 h-8 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="mt-4 space-y-2">
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        </div>
    </div>
);


export const PricingBlock: React.FC<PricingBlockProps> = ({ prices, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4">
        <PriceSkeleton />
        <PriceSkeleton />
        <PriceSkeleton />
      </div>
    );
  }

  if (prices.length === 0) {
    return <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">Информацию о ценах можно уточнить у администратора.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4">
        {prices.map((price) => {
          const isTrial = price.title.toLowerCase().includes('пробное');
          const hasCheckmark = isTrial;
          const priceValue = price.priceRange ?? price.price;
          const priceText = priceValue ? priceValue.replace('-', ' - ') : 'Цена по запросу';

          let canShowCurrency = false;
          if (priceValue !== undefined) {
              if (priceValue.includes('-')) {
                  canShowCurrency = true;
              } else if (!isNaN(parseFloat(priceValue))) {
                  canShowCurrency = true;
              }
          }
          const displayCurrency = price.currency && canShowCurrency;

          return (
            <motion.div
              key={price.id || price.title}
              whileHover={{ y: -5 }}
              className="rounded-2xl p-6 border bg-[var(--card-bg-color)] border-[var(--border-color)]"
            >
              <h3 className="text-xl font-bold text-[var(--text-color-primary)]">{price.title}</h3>
              <p className="mt-2">
                <span className="text-3xl font-extrabold text-[var(--accent-color)]">
                  {priceText}
                  {displayCurrency && ` ${price.currency}`}
                </span>
                <span className="text-gray-500 dark:text-gray-400 font-medium ml-1.5">{price.period}</span>
              </p>
              {price.features && price.features.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-color-secondary)]">
                    {price.features.map(feature => (
                      <li key={feature} className="flex items-start">
                        <span className={`mr-2 font-bold ${hasCheckmark ? 'text-[var(--accent-color)]' : ''}`}>{hasCheckmark ? '✓' : '•'}</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
              )}
            </motion.div>
          )
        })}
      </div>
    </>
  );
};