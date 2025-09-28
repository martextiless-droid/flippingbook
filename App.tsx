import React from 'react';
import FlippingBook from './components/FlippingBook';
import { PAGES } from './constants';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 font-sans antialiased">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">The Dreamwear Collection</h1>
        <p className="text-lg text-gray-600">Flip through our coziest pajama styles.</p>
      </div>
      <FlippingBook pages={PAGES} />
    </main>
  );
};

export default App;