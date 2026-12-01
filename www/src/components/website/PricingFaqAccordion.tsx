import FaqAccordion from "./FaqAccordion";
import type { FaqAccordionItem } from "./FaqAccordion";

interface Props {
  showComparisonLink: boolean;
}

function createFaqItems(showComparisonLink: boolean): FaqAccordionItem[] {
  return [
    {
      id: "commercial-license",
      question: "Are there any restrictions on the commercial license?",
      answer: (
        <p>
          The commercial license has no restrictions except that you cannot
          resell Density as a design system.
        </p>
      ),
    },
    {
      id: "vibe-code",
      question: "Why not just vibe code our UI?",
      answer: (
        <>
          <p>
            Vibe coding is great for prototypes, but it cannot create the
            consistency needed for professional products.
          </p>
          <p>
            Existing design system tools for agents like DESIGN.md provide some
            basic guidance for color and typography, but they're inconsistent.
            Their non-determinism means they cannot be type-checked, linted, or
            make guarantees about accessibility.
          </p>
          <p>
            Density has tools to help you design products with agents and verify
            their correctness.
          </p>
        </>
      ),
    },
    {
      id: "design-kit",
      question: "Why use Density instead of a free design kit?",
      answer: (
        <>
          <p>
            Density is not for everyone. It is specifically designed for
            data-dense products designed for professionals. Tools like shadcn/ui
            are, but do not provide the same depth of hierarchy, simplicity, or
            verifiability that Density does.
          </p>
          {showComparisonLink && (
            <p>
              See our <a href="/compare-design-systems/">comparison page</a> for
              a full breakdown of where Density out-performs other design tools.
            </p>
          )}
        </>
      ),
    },
  ];
}

export default function PricingFaqAccordion({ showComparisonLink }: Props) {
  return <FaqAccordion items={createFaqItems(showComparisonLink)} />;
}
