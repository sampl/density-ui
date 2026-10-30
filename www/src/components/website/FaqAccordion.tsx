import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";

import "./FaqAccordion.css";

export type FaqAccordionItem = {
  id: string;
  question: React.ReactNode;
  answer: React.ReactNode;
};

type FaqAccordionProps = {
  items: FaqAccordionItem[];
};

/** Marketing-style FAQ accordion, single item open at a time. */
export default function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion.Root className="faq-accordion">
      {items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="faq-accordion-item"
        >
          <Accordion.Header>
            <Accordion.Trigger className="faq-accordion-trigger">
              <span>{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="faq-accordion-chevron"
                size={18}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="faq-accordion-panel">
            <div className="faq-accordion-answer">{item.answer}</div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
