import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const CTA = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section id="newsletter" className="py-12 px-4 sm:px-6 lg:px-8 bg-white" data-animate>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 p-8 md:p-12 rounded-lg shadow-sm">
          <div className="text-center mb-6">
            <Mail className="w-10 h-10 text-[#FFA41C] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900">
              Stay Updated with Digimart
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              Subscribe to our newsletter and get exclusive deals, new product announcements, and special offers delivered to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFA41C] focus:border-[#FFA41C] transition-all duration-300"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold rounded-md transition-colors whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span>{isSubmitted ? 'Subscribed!' : 'Subscribe'}</span>
              {!isSubmitted && <Send className="w-4 h-4" />}
            </button>
          </form>

          {isSubmitted && (
            <p className="mt-4 text-center text-[#007185] text-sm animate-fade-in">
              Thank you for subscribing! Check your inbox for confirmation.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTA;

