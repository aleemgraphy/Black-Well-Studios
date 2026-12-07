import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: readonly FaqItem[];
  className?: string;
  reveal?: boolean;
};

export function FaqList({ items, className = "", reveal = true }: FaqListProps) {
  return (
    <div className={`faq ${className}`.trim()}>
      {items.map((item, index) => {
        const content = (
          <details className="faq__item" key={item.question}>
            <summary className="faq__summary">
              <span>{item.question}</span>
              <span className="faq__icon" aria-hidden="true">
                <Plus />
              </span>
            </summary>
            <div className="faq__body">
              <p>{item.answer}</p>
            </div>
          </details>
        );

        return reveal ? (
          <Reveal key={item.question} delay={index * 60}>
            {content}
          </Reveal>
        ) : (
          content
        );
      })}
    </div>
  );
}
