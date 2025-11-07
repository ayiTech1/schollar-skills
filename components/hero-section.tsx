import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="bg-linear-to-br from-primary-50 to-blue-100 section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Quality Education
              <span className="text-primary-600 block">Services</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Expert home tuition, online learning, graduate assistance, and study abroad consultation. 
              Empowering students to achieve their academic goals with personalized support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/apply" className="btn-primary text-lg px-8 py-4">
                Get Started Today
              </Link>
              <Link href="/services" className="btn-outline text-lg px-8 py-4">
                Explore Services
              </Link>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                {['🏠', '💻', '🏢', '🎓'].map((icon, index) => (
                  <div
                    key={index}
                    className="bg-primary-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-sm text-gray-600 font-medium">
                      {['Home Tuition', 'Online Learning', 'Onsite Centers', 'Graduate Support'][index]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}