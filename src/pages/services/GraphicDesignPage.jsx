import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function GraphicDesignPage() {
  return (
    <ServicePageTemplate
      badge="Service 05"
      breadcrumb="Graphic Design & Branding"
      title="Graphic Design & Branding"
      subtitle="Cohesive visual identities, logos, typography, and marketing collateral that give your business a sharp look."
      problemTitle="Signs Your Brand Needs a Refresh"
      problemPoints={[
        'Inconsistent logos, colors, and fonts across your website, social pages, and print.',
        'Generic visuals that fail to differentiate your business from competitors.',
        'Missing source files when you need to print packaging, banners, or decks.',
      ]}
      solutionTitle="Cohesive Brand Identity Systems"
      solutionPoints={[
        'Distinctive logo design paired with a clear color palette and typography system.',
        'Reusable templates for social media, presentations, and print collateral.',
        'Complete vector and high-resolution source files handed over to you.',
      ]}
      features={[
        {
          icon: 'lucide:palette',
          title: 'Logo & Visual Identity',
          description: 'Clean, memorable brand marks with usage guidelines and color systems.',
        },
        {
          icon: 'lucide:layers',
          title: 'Marketing Collateral',
          description: 'Social templates, flyers, packaging, and pitch deck assets.',
        },
        {
          icon: 'lucide:file-check',
          title: 'Full Source Files',
          description: 'Editable vector and print-ready files delivered upon completion.',
        },
      ]}
      faqs={[
        {
          question: 'What file formats do we receive for our logo?',
          answer: 'You receive scalable vector files (SVG, AI/PDF) as well as high-resolution PNGs for web and social use.',
        },
        {
          question: 'Can you match our new brand identity to our website?',
          answer: 'Yes. We design brand systems that translate cleanly into responsive websites and mobile apps.',
        },
      ]}
      ctaTitle="Ready to Sharpen Your Brand Identity?"
      ctaSubtitle="Reach out to discuss your logo, visual system, or marketing collateral."
    />
  );
}
