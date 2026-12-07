import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function SocialMediaPage() {
  return (
    <ServicePageTemplate
      badge="Service 04"
      breadcrumb="Social Media Management"
      title="Social Media Management"
      subtitle="Consistent content planning, visual posts, and page management to keep your brand active and recognizable."
      problemTitle="Why Social Pages Lose Momentum"
      problemPoints={[
        'Inconsistent posting schedules that cause your audience to forget your brand.',
        'Mismatched visuals that do not reflect the quality of your products or services.',
        'Lack of clear calls-to-action directing followers to your website or WhatsApp.',
      ]}
      solutionTitle="Structured Social Presence"
      solutionPoints={[
        'Planned monthly content calendars aligned with your business promotions.',
        'Cohesive, branded post and story creatives designed for clarity.',
        'Consistent page management that keeps your brand active and approachable.',
      ]}
      features={[
        {
          icon: 'lucide:calendar',
          title: 'Content Calendars',
          description: 'Structured monthly posting plans tailored to your products and seasonal offers.',
        },
        {
          icon: 'lucide:image',
          title: 'Branded Visuals',
          description: 'Clean post and story designs that match your brand colors and typography.',
        },
        {
          icon: 'lucide:share-2',
          title: 'Page Consistency',
          description: 'Regular publishing and profile alignment across your active social channels.',
        },
      ]}
      faqs={[
        {
          question: 'Which platforms do you manage?',
          answer: 'We primarily manage Facebook and Instagram business pages, ensuring your visuals and messaging stay consistent.',
        },
        {
          question: 'Do you design the graphics for the posts?',
          answer: 'Yes. Every post and story creative is custom-designed to match your brand identity.',
        },
      ]}
      ctaTitle="Want a More Consistent Social Presence?"
      ctaSubtitle="Let’s plan your monthly content calendar and keep your brand active."
    />
  );
}
