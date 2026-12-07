import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function WebsiteDesignPage() {
  return (
    <ServicePageTemplate
      badge="Service 01"
      breadcrumb="Website Design & Development"
      title="Website Design & Development"
      subtitle="Look established from the first click, win customer trust in 5 seconds, and capture inquiries 24/7."
      problemTitle="Why Many Business Websites Lose Customers"
      problemPoints={[
        'Slow, cluttered pages that make visitors leave within seconds on their phones.',
        'Unclear messaging that hides what you offer and how to contact you.',
        'Outdated designs that make competitors look more established and trustworthy.',
      ]}
      solutionTitle="How Sitely Turns Visitors Into Inquiries"
      solutionPoints={[
        'Clean, modern layouts designed to build instant credibility on every phone and desktop.',
        'Clear service presentation with direct WhatsApp and inquiry buttons.',
        'Full ownership of your website and brand assets with zero ongoing lock-in.',
      ]}
      features={[
        {
          icon: 'lucide:layout',
          title: 'Credibility-First Design',
          description: 'Tailored layouts that make your business look established and easy to trust.',
        },
        {
          icon: 'lucide:zap',
          title: 'Built for Mobile Buyers',
          description: 'Fast-loading pages that work smoothly on every smartphone.',
        },
        {
          icon: 'lucide:message-circle',
          title: '24/7 Lead Capture',
          description: 'Direct WhatsApp buttons and inquiry forms placed where customers look first.',
        },
      ]}
      faqs={[
        {
          question: 'How long does a business website take to launch?',
          answer: 'Most business websites are ready to launch within 1 to 2 weeks.',
        },
        {
          question: 'Will my website work properly on mobile phones?',
          answer: 'Yes. Every page is built so customers on any smartphone can browse and message you effortlessly.',
        },
      ]}
      ctaTitle="Ready to Launch a Website Customers Trust?"
      ctaSubtitle="Share your business goals with our Karachi studio and get a clear scope and timeline."
    />
  );
}
