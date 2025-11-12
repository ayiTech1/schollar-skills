export default function FeaturesSection() {
  const features = [
    {
      icon: '👨‍🏫',
      title: 'Expert Tutors',
      description: 'Qualified and experienced educators dedicated to student success.'
    },
    {
      icon: '📚',
      title: 'Personalized Learning',
      description: 'Customized lesson plans tailored to individual learning styles and goals.'
    },
    {
      icon: '⚡',
      title: 'Flexible Scheduling',
      description: 'Learn at your own pace with convenient time slots that fit your schedule.'
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Regular assessments and progress reports to monitor improvement.'
    },
    {
      icon: '🌍',
      title: 'Global Reach',
      description: 'Access to international education opportunities and expert guidance.'
    },
    {
      icon: '💼',
      title: 'Career Support',
      description: 'Comprehensive assistance for academic and professional advancement.'
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Scholar Skils?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to providing exceptional educational services that 
            empower students to reach their full potential.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}