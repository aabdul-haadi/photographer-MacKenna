import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles, Camera } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'families', name: 'Families' },
    { id: 'couples', name: 'Couples & Engagement' },
    { id: 'maternity', name: 'Maternity' },
    { id: 'seniors', name: 'Senior Portraits' },
    { id: 'weddings', name: 'Weddings' },
  ];

  const portfolioImages = [
    {
      id: 1,
      category: 'families',
      src: 'https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg',
      alt: 'Family Session - The Johnson Family',
      title: 'The Johnson Family',
      description: 'A beautiful autumn family session at the local park'
    },
    {
      id: 2,
      category: 'couples',
      src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      alt: 'Engagement Session - Sarah & Mike',
      title: 'Sarah & Mike Engagement',
      description: 'Golden hour engagement session in downtown'
    },
    {
      id: 3,
      category: 'seniors',
      src: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg',
      alt: 'Senior Portraits - Emma',
      title: 'Emma\'s Senior Session',
      description: 'Natural light senior portraits celebrating graduation'
    },
    {
      id: 4,
      category: 'maternity',
      src: 'https://images.pexels.com/photos/1556652/pexels-photo-1556652.jpeg',
      alt: 'Maternity Session - Expecting Joy',
      title: 'Expecting Joy',
      description: 'A tender maternity session in the golden fields'
    },
    {
      id: 5,
      category: 'weddings',
      src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      alt: 'Wedding - The Perfect Day',
      title: 'The Perfect Day',
      description: 'Capturing every precious moment of their special day'
    },
    {
      id: 6,
      category: 'families',
      src: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg',
      alt: 'Family Session - New Baby',
      title: 'Welcoming Baby Harper',
      description: 'In-home session welcoming the newest family member'
    },
    {
      id: 7,
      category: 'couples',
      src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      alt: 'Anniversary Session - 10 Years Strong',
      title: '10 Years Strong',
      description: 'Celebrating a decade of love and laughter'
    },
    {
      id: 8,
      category: 'seniors',
      src: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      alt: 'Senior Portraits - Athletic Senior',
      title: 'Athletic Achievement',
      description: 'Showcasing both academic and athletic accomplishments'
    },
    {
      id: 9,
      category: 'families',
      src: 'https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg',
      alt: 'Extended Family Gathering',
      title: 'Three Generations',
      description: 'Extended family session capturing all the grandchildren'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory);

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredImages[newIndex].id);
  };

  const selectedImageData = selectedImage 
    ? filteredImages.find(img => img.id === selectedImage)
    : null;

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
            <Camera className="h-5 w-5 text-purple-600" />
            <span className="text-purple-700 font-semibold">My Work</span>
          </div>
          <h1 className="text-6xl font-serif font-bold bg-gradient-to-r from-stone-800 via-purple-700 to-pink-700 bg-clip-text text-transparent">
            Portfolio Gallery
          </h1>
          <div className="flex justify-center space-x-2">
            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            <div className="w-8 h-1 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"></div>
            <div className="w-4 h-1 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"></div>
          </div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            A collection of my favorite moments captured through the lens
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl'
                  : 'bg-white text-stone-700 border-2 border-stone-200 hover:border-purple-400 hover:text-purple-700 hover:bg-purple-50 shadow-lg hover:shadow-xl'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image) => (
            <div 
              key={image.id}
              className="group cursor-pointer"
              onClick={() => openLightbox(image.id)}
            >
              <div className="relative aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center space-x-2 mb-3">
                      <Heart className="h-4 w-4 text-pink-400" />
                      <span className="text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {image.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{image.title}</h3>
                    <p className="text-white/90 text-sm leading-relaxed">{image.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && selectedImageData && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-pink-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
            >
              <X className="h-8 w-8" />
            </button>
            
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-pink-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-pink-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="max-w-5xl max-h-full flex items-center justify-center">
              <img
                src={selectedImageData.src}
                alt={selectedImageData.alt}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 text-center text-white bg-black/30 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Sparkles className="h-5 w-5 text-pink-400" />
                <span className="text-pink-200 font-medium">{selectedImageData.category}</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{selectedImageData.title}</h3>
              <p className="text-white/90 text-lg">{selectedImageData.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;