import { Zap, Shield, HeadphonesIcon, RefreshCw } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Instant access to your digital products. Download immediately after purchase.',
      color: 'gold-light',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'Your transactions are protected with industry-standard encryption and security.',
      color: 'gold',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Our dedicated support team is always ready to help you with any questions.',
      color: 'gold-dark',
    },
    {
      icon: RefreshCw,
      title: 'Money-Back Guarantee',
      description: 'Not satisfied? Get a full refund within 30 days, no questions asked.',
      color: 'gold-light',
    },
  ];

  return (
    <section id="features" className="py-12 px-4 sm:px-6 lg:px-8 bg-white" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Why Choose Digimart?
          </h2>
          <p className="text-sm text-gray-600">
            Experience the best in digital commerce with our premium features
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const gradientMap = {
              'gold-light': 'linear-gradient(135deg, #FFD700, #FFA500)',
              'gold': 'linear-gradient(135deg, #FFA500, #B8860B)',
              'gold-dark': 'linear-gradient(135deg, #B8860B, #8B6914)',
            };
            const gradient = gradientMap[feature.color] || gradientMap['gold-light'];
            
            return (
              <div
                key={index}
                className="group bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md hover:border-[#FFA41C]/30 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: gradient }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-[#C7511F] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;

