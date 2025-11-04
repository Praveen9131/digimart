import { Award, Users, Globe, Shield, Zap, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers', color: 'text-blue-600' },
    { icon: Award, value: '10K+', label: 'Digital Products', color: 'text-purple-600' },
    { icon: Globe, value: '120+', label: 'Countries Served', color: 'text-green-600' },
    { icon: Shield, value: '99.9%', label: 'Uptime Guarantee', color: 'text-orange-600' },
  ];

  return (
    <section id="about" className="py-12 px-4 sm:px-6 lg:px-8 bg-white" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm border border-gray-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Digimart
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your trusted digital marketplace connecting creators with premium digital products
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                  <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
              <Zap className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide creators and businesses with access to premium digital products that help them achieve their goals faster and more efficiently.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg">
              <Heart className="w-10 h-10 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the world's most trusted digital marketplace, empowering millions of creators and businesses worldwide.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Why Choose Digimart?
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-[#FFD814] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-black" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Secure & Safe</h4>
                <p className="text-sm text-gray-600">
                  All transactions are protected with industry-standard encryption
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-[#FFA41C] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Instant Access</h4>
                <p className="text-sm text-gray-600">
                  Download your purchases immediately after payment
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-[#007185] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
                <p className="text-sm text-gray-600">
                  Our team is always here to help you succeed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

