export default function StatsSection() {
  const stats = [
    { number: '5000+', label: 'Students Helped' },
    { number: '200+', label: 'Expert Tutors' },
    { number: '50+', label: 'Subjects Covered' },
    { number: '98%', label: 'Success Rate' }
  ];

  return (
    <section className="section-padding bg-primary-600 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold">
                {stat.number}
              </div>
              <div className="text-primary-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}