import { notFound } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ApplicationForm from '@/components/application-form';
import { SERVICES } from '@/constants/services';

interface ApplyPageProps {
  params: {
    service: string;
  };
}

export default function ApplyPage({ params }: ApplyPageProps) {
  const service = SERVICES.find(s => s.slug === params.service);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Apply for {service.title}
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Complete the form below to get started with our {service.title.toLowerCase()} service.
                Our team will contact you within 24 hours to discuss your requirements.
              </p>
            </div>
            
            <ApplicationForm service={service} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    service: service.slug,
  }));
}