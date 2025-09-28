import React from 'react';
import { PageSideContent } from '../types';

interface PageProps {
  frontContent: PageSideContent;
  backContent: PageSideContent;
  isFlipped: boolean;
  zIndex: number;
  pageNumberLeft: number;
  pageNumberRight: number;
}

const PageSide: React.FC<{ content: PageSideContent, pageNumber: number }> = ({ content, pageNumber }) => {
  if (content.isCover) {
    return (
      <div className="w-full h-full bg-slate-800 text-white flex flex-col items-center justify-center p-8 shadow-inner">
        <h2 className="text-4xl font-bold tracking-wider">{content.title}</h2>
        <p className="mt-4 text-lg text-slate-300">{content.text}</p>
        <div className="absolute bottom-4 text-sm text-slate-400">Front Cover</div>
      </div>
    );
  }
  if (content.isEnd) {
    return (
      <div className="w-full h-full bg-slate-800 text-white flex flex-col items-center justify-center p-8 shadow-inner">
        <h2 className="text-3xl font-bold">{content.title}</h2>
        <p className="mt-2 text-md text-slate-300">{content.text}</p>
        <div className="absolute bottom-4 text-sm text-slate-400">Back Cover</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-6 flex flex-col overflow-hidden relative shadow-inner">
      {content.imageUrl && (
        <div className="w-full h-1/2 mb-4 overflow-hidden rounded-md">
            <img src={content.imageUrl} alt={content.title || 'Catalog image'} className="w-full h-full object-cover" />
        </div>
      )}
      <div className={`flex-grow flex flex-col ${content.imageUrl ? '' : 'justify-center'}`}>
        {content.title && <h3 className="text-xl font-semibold text-gray-800 mb-2">{content.title}</h3>}
        {content.text && <p className="text-gray-600 text-sm leading-relaxed">{content.text}</p>}
      </div>
      <div className="absolute bottom-4 text-center w-full left-0 text-xs text-gray-400">{pageNumber}</div>
    </div>
  );
};

const Page: React.FC<PageProps> = ({ frontContent, backContent, isFlipped, zIndex, pageNumberLeft, pageNumberRight }) => {
  return (
    <div
      className="absolute top-0 left-0 md:left-1/2 w-full md:w-1/2 h-full transition-transform duration-700 ease-in-out"
      style={{
        transformStyle: 'preserve-3d',
        transformOrigin: 'left center',
        transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
        zIndex: zIndex,
      }}
    >
      {/* Front of the page (visible initially, becomes the left page after flip) */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      >
         <PageSide content={backContent} pageNumber={pageNumberLeft}/>
      </div>

      {/* Back of the page (visible after flip, becomes the right page) */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
      >
        <PageSide content={frontContent} pageNumber={pageNumberRight} />
      </div>
    </div>
  );
};

export default Page;