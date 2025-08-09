import React, { useState, useEffect } from 'react';
import { Play, Clock, User, ExternalLink } from 'lucide-react';

const LearningResource = () => {
  const [videos, setVideos] = useState([]);

  // Sample tech videos data - in a real app, this would come from an API
  useEffect(() => {
    const sampleVideos = [
      {
        id: 1,
        title: "React 18 - Complete Guide for Beginners",
        channel: "Tech With Tim",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop",
        duration: "2:45:30",
        views: "1.2M",
        url: "https://youtube.com/watch?v=example1"
      },
      {
        id: 2,
        title: "JavaScript ES6+ Features You Must Know",
        channel: "Traversy Media",
        thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop",
        duration: "1:35:20",
        views: "850K",
        url: "https://youtube.com/watch?v=example2"
      },
      {
        id: 3,
        title: "Node.js Crash Course 2024",
        channel: "The Net Ninja",
        thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=225&fit=crop",
        duration: "3:12:45",
        views: "2.1M",
        url: "https://youtube.com/watch?v=example3"
      },
      {
        id: 4,
        title: "Python for Data Science - Complete Tutorial",
        channel: "freeCodeCamp",
        thumbnail: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400&h=225&fit=crop",
        duration: "4:20:15",
        views: "3.5M",
        url: "https://youtube.com/watch?v=example4"
      },
      {
        id: 5,
        title: "Docker & Kubernetes Explained",
        channel: "TechWorld with Nana",
        thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400&h=225&fit=crop",
        duration: "2:28:30",
        views: "1.8M",
        url: "https://youtube.com/watch?v=example5"
      },
      {
        id: 6,
        title: "Git & GitHub Tutorial for Beginners",
        channel: "Programming with Mosh",
        thumbnail: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=225&fit=crop",
        duration: "1:15:45",
        views: "950K",
        url: "https://youtube.com/watch?v=example6"
      }
    ];
    setVideos(sampleVideos);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="bg-purple-800 h-16 flex items-center justify-between px-6 shadow-lg">
        <div className="text-white text-2xl font-bold">TechLearn</div>
        <div className="hidden md:flex space-x-8 text-white">
          <a href="#" className="hover:text-purple-200 transition-colors">Home</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Videos</a>
          <a href="#" className="hover:text-purple-200 transition-colors">My Courses</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Categories</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Contact</a>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors">
          Sign Up
        </button>
      </nav>

      {/* Hero Section */}
      <div 
        className="relative h-96 flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(79, 70, 229, 0.7), rgba(75, 0, 130, 0.7)), url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=400&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-4xl px-6">
          <h1 className="text-5xl font-bold mb-4">Your Personalized Learning Hub</h1>
          <p className="text-xl mb-8 text-purple-100">Browse recommended YouTube videos on trending tech topics</p>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all transform hover:scale-105">
            Explore Videos
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-purple-800 text-center mb-12">
          Top Recommended Videos
        </h2>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div 
              key={video.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden group"
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm flex items-center">
                  <Clock size={12} className="mr-1" />
                  {video.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-indigo-600 rounded-full p-4 hover:bg-indigo-700 transition-colors">
                    <Play size={24} className="text-white" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                  {video.title}
                </h3>
                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <User size={16} className="mr-2" />
                  <span className="mr-4">{video.channel}</span>
                  <span>• {video.views} views</span>
                </div>
                <button 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                  onClick={() => window.open(video.url, '_blank')}
                >
                  <span className="mr-2">Watch Now</span>
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Section */}
        <div className="text-center mt-12">
          <button className="bg-purple-800 hover:bg-purple-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
            Load More Videos
          </button>
        </div>

        {/* Categories Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-purple-800 text-center mb-8">
            Browse by Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['React', 'JavaScript', 'Python', 'Node.js', 'Docker', 'AWS', 'Machine Learning', 'DevOps'].map((category) => (
              <button 
                key={category}
                className="bg-white hover:bg-indigo-50 text-gray-700 hover:text-indigo-600 py-3 px-4 rounded-lg shadow hover:shadow-md transition-all border-2 border-transparent hover:border-indigo-200"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-8 text-center">
        <p className="text-sm">© 2025 TechLearn. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LearningResource;