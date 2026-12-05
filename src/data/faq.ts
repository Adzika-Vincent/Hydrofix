/**
 * Frequently Asked Questions — Hydrofix Company Limited
 *
 * Source of truth for every visible Q&A on the site.
 * Edit this file to update content; rebuild to publish changes.
 */

export interface FAQItem {
  id: string;
  question: string;
  /** Plain-text answer rendered as a single paragraph. */
  answer?: string;
  /** Pre-rendered HTML answer for richer layouts (lists, multi-paragraph text). */
  answerHtml?: string;
}

export const faqs: FAQItem[] = [
  {
    id: 'pricing',
    question: 'How much do your water services cost?',
    answerHtml: `
      <p class="leading-relaxed text-[var(--hydrofix-charcoal)]">
        The cost of our water services varies depending on several project-specific factors. These include
        the type of service required, drilling depth and geological conditions, site location and access,
        equipment and materials needed, and the overall scope of the work.
      </p>
      <p class="mt-3 leading-relaxed text-[var(--hydrofix-charcoal)]">
        Because every site is different, we provide detailed quotations after assessing your specific
        requirements. Contact us to discuss your project and we will prepare a transparent, itemised quote
        tailored to your needs.
      </p>`,
  },
  {
    id: 'duration',
    question: 'How long does each service take to complete?',
    answerHtml: `
      <p class="leading-relaxed text-[var(--hydrofix-charcoal)]">
        Completion time depends on the service, site conditions, weather, and project scope. Below is an
        overview of what influences timelines for each of our services:
      </p>
      <ul class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--hydrofix-charcoal)]">
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Geophysical survey:</strong> Site size,
          accessibility, and the extent of subsurface mapping required.</li>
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Borehole drilling:</strong> Drilling depth,
          geological formation hardness, and site conditions.</li>
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Pump installation:</strong> Pump type and
          capacity, electrical setup, and system commissioning.</li>
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Borehole repair:</strong> Nature of the fault,
          depth of intervention, and parts availability.</li>
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Hydrofracture:</strong> Borehole condition,
          target fracture zones, and pressure testing requirements.</li>
        <li><strong class="text-[var(--hydrofix-primary-dark)]">Water treatment:</strong> Water-quality test
          results, treatment complexity, and system sizing.</li>
      </ul>
      <p class="mt-3 leading-relaxed text-[var(--hydrofix-charcoal)]">
        We will provide an estimated timeline during the project assessment so you know what to expect before
        work begins.
      </p>`,
  },
  {
    id: 'suitability',
    question: 'How do I know whether my property is suitable for borehole drilling?',
    answer: `A geophysical survey is the most reliable way to determine whether your land has viable groundwater. Our team uses electrical resistivity and electromagnetic methods to map subsurface formations, identify potential aquifers, and estimate drilling depth, all before any hole is sunk. This scientific assessment significantly reduces the risk of drilling a dry borehole and helps us recommend the most cost-effective approach for your specific site. Contact us to arrange a survey.`,
  },
  {
    id: 'low-yield',
    question: 'What happens if a borehole produces little or no water?',
    answer: `Low water yield can result from seasonal variation, inadequate drilling depth, formation blockage, or natural aquifer limitations. Hydrofix offers comprehensive diagnostics to identify the cause. Depending on findings, we may recommend borehole rehabilitation, pump replacement, or hydrofracture treatment to open fractures and improve flow. Please note that hydrofracture success depends on geological conditions and cannot be guaranteed to increase yield in every case. We will advise honestly based on our assessment.`,
  },
  {
    id: 'pumps-treatment',
    question: 'Do you provide water pumps and water treatment after drilling?',
    answer: `Yes. In addition to drilling and surveys, Hydrofix supplies and installs water pumping systems — both submersible and surface pumps — matched to your borehole's yield and depth. We also offer water treatment solutions for quality concerns such as hardness, iron, fluoride, salinity, bacterial contamination, turbidity, and taste or odour issues. Systems range from point-of-use filters to full commercial and industrial plants, all designed and installed to relevant standards. Speak with us to discuss your requirements.`,
  },
];
