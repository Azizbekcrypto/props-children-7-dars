
// ============================================
// 3-FAYL: App.jsx
// ============================================
import React from 'react';
import NewBooksSection from './components/NewBooksSection';
import AudioBooksSection from './components/AudioBooksSection';

// Mock data
const newBooksData = [
  { 
    id: 1, 
    title: '1984', 
    author: 'Jorj Oruell', 
    rating: 4.7, 
    price: '45,000', 
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop', 
    genre: 'FANTASTIKA' 
  },
  { 
    id: 2, 
    title: 'Rich dad poor dad', 
    author: 'Robert Kiyosaki', 
    rating: 4.7, 
    price: '65,000', 
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop', 
    genre: 'BIZNES' 
  },
  { 
    id: 3, 
    title: 'Kod 8', 
    author: 'Anna Kovaleva', 
    rating: 4.7, 
    price: '52,000', 
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&h=400&fit=crop', 
    genre: 'FANTASTIKA' 
  },
  { 
    id: 4, 
    title: 'Дилининг КИЗ', 
    author: 'Tohir Malik', 
    rating: 4.7, 
    price: '38,000', 
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop', 
    genre: 'BADIIY' 
  },
  { 
    id: 5, 
    title: 'Беғаразликнинг нотӯгри хатоси', 
    author: 'Mark Menson', 
    rating: 4.7, 
    price: '48,000', 
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop', 
    genre: 'PSIXOLOGIYA' 
  },
];

const audioBooksData = [
  { 
    id: 1, 
    title: 'EGO IS THE ENEMY', 
    author: 'Ryan Holiday', 
    rating: 4.7, 
    duration: '3:45:20', 
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=400&fit=crop', 
    genre: 'BIZNES' 
  },
  { 
    id: 2, 
    title: 'РӘКІТ', 
    author: 'Jon Smith', 
    rating: 4.7, 
    duration: '5:12:30', 
    image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=300&h=400&fit=crop', 
    genre: 'FANTASTIKA' 
  },
  { 
    id: 3, 
    title: 'Беғаразликнинг нотӯгри хатоси', 
    author: 'Mark Menson', 
    rating: 4.7, 
    duration: '4:23:15', 
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop', 
    genre: 'PSIXOLOGIYA' 
  },
  { 
    id: 4, 
    title: 'ДИЛИНИНГ КИЗ', 
    author: 'Tohir Malik', 
    rating: 4.7, 
    duration: '6:45:00', 
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop', 
    genre: 'BADIIY' 
  },
  { 
    id: 5, 
    title: 'CITY ON THE EDGE', 
    author: 'Sarah Johnson', 
    rating: 4.7, 
    duration: '7:20:45', 
    image: 'https://images.unsplash.com/photo-1480694313141-fce5e697ee25?w=300&h=400&fit=crop', 
    genre: 'THRILLER' 
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <NewBooksSection books={newBooksData} />
      <AudioBooksSection books={audioBooksData} />
    </div>
  );
}

export default App;