// ============================================
// 1-FAYL: NewBooksSection.jsx
// ============================================
import React, { useState } from 'react';
import { Star, Bookmark, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const NewBooksSection = ({ books }) => {
  const [bookmarks, setBookmarks] = useState({});

  const toggleBookmark = (bookId) => {
    setBookmarks(prev => ({ ...prev, [bookId]: !prev[bookId] }));
  };

  return (
    <div className="w-full bg-gray-50 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Янги кўшилганлар</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition">
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition">
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Books Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px' }}>
          {books.map((book) => (
            <div key={book.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative mb-3 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-[3/4] relative">
                  <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  
                  {/* Genre Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium">
                      {book.genre}
                    </span>
                  </div>
                  
                  {/* Bookmark Button */}
                  <button 
                    onClick={() => toggleBookmark(book.id)}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition-all"
                  >
                    <Bookmark 
                      className={`w-4 h-4 ${bookmarks[book.id] ? 'fill-orange-500 text-orange-500' : 'text-gray-700'}`} 
                    />
                  </button>
                </div>
              </div>
              
              {/* Book Info */}
              <div className="space-y-1">
                <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-orange-500 transition-colors">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-500">{book.author}</p>
                
                {/* Rating and Price */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                    <span className="text-sm font-medium text-gray-900">{book.rating}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">{book.price} сўм</span>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg p-1.5 transition-colors">
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewBooksSection;