import { useState } from 'react';
import { Palette, Code, Camera, Video, Music, BookOpen, Briefcase, TrendingUp } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      icon: Palette,
      name: 'Design & Graphics',
      count: '1,234',
      color: 'from-purple-500 to-pink-500',
      description: 'Logos, templates, and design assets',
    },
    {
      icon: Code,
      name: 'Web Development',
      count: '856',
      color: 'from-blue-500 to-cyan-500',
      description: 'Templates, themes, and code snippets',
    },
    {
      icon: Camera,
      name: 'Photography',
      count: '2,567',
      color: 'from-orange-500 to-red-500',
      description: 'Stock photos and image packs',
    },
    {
      icon: Video,
      name: 'Video & Motion',
      count: '423',
      color: 'from-red-500 to-pink-500',
      description: 'Video templates and presets',
    },
    {
      icon: Music,
      name: 'Audio & Music',
      count: '789',
      color: 'from-green-500 to-emerald-500',
      description: 'Sound effects and music tracks',
    },
    {
      icon: BookOpen,
      name: 'E-Learning',
      count: '1,089',
      color: 'from-indigo-500 to-purple-500',
      description: 'Courses and educational content',
    },
    {
      icon: Briefcase,
      name: 'Business',
      count: '654',
      color: 'from-gray-600 to-gray-800',
      description: 'Business templates and tools',
    },
    {
      icon: TrendingUp,
      name: 'Marketing',
      count: '912',
      color: 'from-yellow-500 to-orange-500',
      description: 'Marketing materials and templates',
    },
  ];

  return (
    <section id="categories" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#EAEDED]" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg p-4 mb-6 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Shop by Category
          </h2>
          <p className="text-sm text-gray-600">
            Browse our wide range of digital product categories
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <a
                key={index}
                href="#shop"
                className="group bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-[#FFA41C] transition-all duration-300 text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#C7511F] transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500 mb-2">{category.description}</p>
                <span className="text-sm text-[#007185] group-hover:text-[#C7511F]">
                  {category.count} products
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;

