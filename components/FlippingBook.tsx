import React, { useState, useCallback } from 'react';
import Page from './Page';
import { PageType } from '../types';

interface FlippingBookProps {
  pages: PageType[];
}

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);


const FlippingBook: React.FC<FlippingBookProps> = ({ pages }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = pages.length;

  const goToNextPage = useCallback(() => {
    setCurrentPage((current) => Math.min(current + 1, totalPages));
  }, [totalPages]);

  const goToPrevPage = useCallback(() => {
    setCurrentPage((current) => Math.max(current - 1, 0));
  }, []);

  return (
    <div className="flex items-center justify-center space-x-4">
      <button
        onClick={goToPrevPage}
        disabled={currentPage === 0}
        className="p-3 rounded-full bg-white/70 shadow-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        aria-label="Previous Page"
      >
        <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
      </button>

      <div
        className="w-[400px] h-[500px] md:w-[800px] md:h-[500px] relative"
        style={{ perspective: '2000px' }}
      >
        {pages.map((page, index) => {
          const isFlipped = index < currentPage;
          const zIndex = isFlipped ? index + 1 : totalPages - index;
          
          return (
            <Page
              key={page.id}
              frontContent={page.front}
              backContent={page.back}
              isFlipped={isFlipped}
              zIndex={zIndex}
              pageNumberLeft={index * 2 + 2}
              pageNumberRight={index * 2 + 1}
            />
          );
        })}
      </div>

      <button
        onClick={goToNextPage}
        disabled={currentPage === totalPages}
        className="p-3 rounded-full bg-white/70 shadow-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        aria-label="Next Page"
      >
        <ChevronRightIcon className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
};

export default FlippingBook;