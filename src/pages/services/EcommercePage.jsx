import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function EcommercePage() {
  return (
    <ServicePageTemplate
      badge="Service 02"
      breadcrumb="E-commerce Website Development"
      title="E-commerce Website Development"
      subtitle="Online storefronts designed for smooth product discovery, cart management, and frictionless checkout."
      problemTitle="Common E-commerce Bottlenecks"
      problemPoints={[
        'Confusing product categories and slow filtering on mobile devices.',
        'Complicated checkout flows that cause shoppers to abandon their carts.',
        'High third-party marketplace commissions eating into your margins.',
      ]}
      solutionTitle="Storefronts Built for Conversion"
      solutionPoints={[
        'Clean product catalogs with intuitive category browsing and search.',
        'Real-time cart management with product customization and add-ons.',
        'Direct WhatsApp ordering or payment gateway integration tailored to your workflow.',
      ]}
      features={[
        {
          icon: 'lucide:shopping-bag',
          title: 'Product Catalog & Filtering',
          description: 'Organized collections, variants, and clear pricing for effortless browsing.',
        },
        {
          icon: 'lucide:shopping-cart',
          title: 'Real-Time Cart Flow',
          description: 'Smooth add-to-cart, quantity updates, and instant order summaries.',
        },
        {
          icon: 'lucide:message-square',
          title: 'WhatsApp or Gateway Checkout',
          description: 'Accept formatted orders directly on WhatsApp or via integrated checkout.',
        },
      ]}
      faqs={[
        {
          question: 'Can customers place orders directly through WhatsApp?',
          answer: 'Yes. We can configure your cart to send a formatted order summary directly to your business WhatsApp number.',
        },
        {
          question: 'Can we manage products and categories easily?',
          answer: 'Yes. We structure your catalog cleanly and provide guidance on updating products, prices, and stock.',
        },
      ]}
      ctaTitle="Ready to Launch Your Online Store?"
      ctaSubtitle="Let’s build a fast, commission-free storefront tailored to your products."
    />
  );
}
