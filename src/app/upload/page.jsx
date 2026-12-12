// src/app/upload/page.jsx
'use client';
import { useState } from 'react';
import ImageUpload from '@/components/gallery/ImageUpload';
import Link from 'next/link';

export default function UploadPage() {
  // Generate a unique user ID for anonymous users
  const [anonymousUserId] = useState(() => {
    if (typeof window !== 'undefined') {
      let userId = localStorage.getItem('anonymousUserId');
      if (!userId) {
        userId = 'anonymous_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('anonymousUserId', userId);
      }
      return userId;
    }
    return 'anonymous_' + Math.random().toString(36).substr(2, 9);
  });

return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 py-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Navigation */}
        <nav className="mb-8">
          <Link 
            href="/gallery" 
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300 group mb-6"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Gallery
          </Link>
        </nav>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg shadow-blue-500/25">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6">
              Upload Your Images
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Share the Images to see it reflect in the gallery
            </p>
          </div>

          {/* Upload Component */}
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-700/50 shadow-2xl overflow-hidden">
            <div className="p-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20">
              <div className="bg-gray-900/80 rounded-2xl p-8">
                <ImageUpload userId={anonymousUserId} />
              </div>
            </div>
          </div>

          {/* ... rest of the features grid and footer remains the same */}
        </div>
      </div>
    </div>
  );
}