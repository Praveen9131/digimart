import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Digital Designer',
      image: '👩‍💼',
      rating: 5,
      text: 'Digimart has transformed my workflow. The quality of products is outstanding and the instant delivery is a game-changer!',
    },
    {
      name: 'Michael Chen',
      role: 'Web Developer',
      image: '👨‍💻',
      rating: 5,
      text: 'Best marketplace for digital products. I\'ve purchased multiple items and every single one exceeded my expectations.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Specialist',
      image: '👩‍💼',
      rating: 4.5,
      text: 'The support team is incredible and the products are top-notch. Highly recommend Digimart to anyone looking for quality digital assets.',
    },
    {
      name: 'David Park',
      role: 'Entrepreneur',
      image: '👨‍💼',
      rating: 5,
      text: 'I\'ve tried many marketplaces, but Digimart stands out with its curated selection and excellent customer service.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < fullStars
                ? 'fill-[#FFA41C] text-[#FFA41C]'
                : i === fullStars && hasHalfStar
                ? 'fill-[#FFA41C]/50 text-[#FFA41C]/50'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#EAEDED]" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg p-4 mb-6 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Customer Reviews
          </h2>
          <p className="text-sm text-gray-600">
            What our customers are saying about us
          </p>
        </div>

        <div className="relative">
          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-full px-4"
                >
                  <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg text-center max-w-4xl mx-auto shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="text-5xl mb-4">{testimonial.image}</div>
                    <div className="mb-4 flex justify-center">
                      {renderStars(testimonial.rating)}
                    </div>
                    <p className="text-base md:text-lg text-gray-700 mb-4 italic leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-2 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-md"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-2 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-md"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#FFA41C] w-8 h-2'
                    : 'bg-gray-300 w-2 h-2 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

