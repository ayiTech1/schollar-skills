import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { SERVICES } from '@/constants/services';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = SERVICES.find(s => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-linear-to-br from-primary-50 to-blue-100 section-padding">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-6xl mb-6">{service.icon}</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {service.longDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={`/apply/${service.slug}`} className="btn-primary text-lg px-8 py-4">
                  Apply Now
                </Link>
                <Link href="/services" className="btn-outline text-lg px-8 py-4">
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                What We Offer
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mt-1 shrink-0">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <p className="text-gray-700 text-lg">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-50 section-padding">
          <div className="container-custom text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Take the first step towards achieving your educational goals with our expert guidance.
            </p>
            <Link href={`/apply/${service.slug}`} className="btn-primary text-lg px-8 py-4">
              Apply for {service.title}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}