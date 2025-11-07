import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="section-padding bg-gray-900 text-white">
      <div className="container-custom text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of successful students who have achieved their academic 
          goals with our expert guidance and support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/apply" className="btn-secondary text-lg px-8 py-4">
            Apply for Services
          </Link>
          <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}