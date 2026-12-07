import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function MobileAppPage() {
  return (
    <ServicePageTemplate
      badge="Service 03"
      breadcrumb="Mobile App Development"
      title="Mobile App Development"
      subtitle="Put your brand directly on your customers’ phones for repeat orders, loyalty, and effortless shopping."
      problemTitle="Why Businesses Miss Repeat Orders"
      problemPoints={[
        'Relying only on social feeds means customers easily forget your brand between purchases.',
        'Clunky ordering experiences that frustrate people on their phones.',
        'Manual order tracking that slows down your team as daily volume grows.',
      ]}
      solutionTitle="Apps Built for Repeat Business"
      solutionPoints={[
        'One smooth mobile app that works on both Android and iOS phones.',
        'Simple, thumb-friendly screens that make reordering effortless.',
        'Real-time order and customer updates connected to your business workflow.',
      ]}
      features={[
        {
          icon: 'lucide:smartphone',
          title: 'Android & iOS Ready',
          description: 'Reach every customer regardless of whether they use an Android phone or an iPhone.',
        },
        {
          icon: 'lucide:database',
          title: 'Streamlined Operations',
          description: 'Keep orders, bookings, and customer details organized in one place.',
        },
        {
          icon: 'lucide:shield-check',
          title: 'Full Business Ownership',
          description: 'Complete ownership of your app and store accounts upon launch.',
        },
      ]}
      faqs={[
        {
          question: 'Will the app work on both Android and iOS?',
          answer: 'Yes. We build mobile apps that run smoothly on both Android and iOS devices.',
        },
        {
          question: 'Can the app connect to our existing website or ordering flow?',
          answer: 'Yes. We can connect your mobile app to your existing store, menu, or business workflow.',
        },
      ]}
      ctaTitle="Ready to Put Your Brand on Customers’ Phones?"
      ctaSubtitle="Discuss your app idea with our team and get a clear, practical roadmap."
    />
  );
}
