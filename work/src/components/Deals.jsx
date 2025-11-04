import { Clock, TrendingUp } from 'lucide-react';

const Deals = () => {
  const deals = [
    {
      title: 'Flash Sale',
      subtitle: 'Up to 50% OFF',
      description: 'Limited time offer on premium products',
      color: 'from-red-600 to-orange-600',
      timeLeft: '2h 15m',
    },
    {
      title: 'New Arrivals',
      subtitle: 'Fresh Products',
      description: 'Check out our latest digital products',
      color: 'from-blue-600 to-purple-600',
      timeLeft: null,
    },
    {
      title: 'Best Sellers',
      subtitle: 'Top Rated',
      description: 'Most popular products this month',
      color: 'from-green-600 to-emerald-600',
      timeLeft: null,
    },
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-[#EAEDED]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {deals.map((deal, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r ${deal.color} rounded-lg p-6 text-white hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">{deal.title}</h3>
                  <p className="text-lg opacity-90 mb-2">{deal.subtitle}</p>
                </div>
                {deal.timeLeft && (
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-semibold">{deal.timeLeft}</span>
                  </div>
                )}
              </div>
              <p className="text-sm opacity-80 mb-4">{deal.description}</p>
              <button className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-md hover:bg-gray-100 transition-colors text-sm">
                Shop Now →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Deals;

