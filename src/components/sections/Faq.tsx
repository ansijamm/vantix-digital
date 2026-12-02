import { formatPrice, paymentTerms, themePricing } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * Common questions. The figures are read from src/content/pricing.ts, so the
 * answers stay correct when prices or payment terms change.
 */
export function Faq() {
  const lowest = Math.min(...Object.values(themePricing).map((item) => item.from));

  const questions: { question: string; answer: string }[] = [
    {
      question: "How much does a website cost?",
      answer: `Themes start from ${formatPrice(lowest)}. Your total depends on the theme, the number of pages and the features you add. The project builder shows an estimate as you choose, before you speak to anyone.`,
    },
    {
      question: "What is the difference between the estimate and a quote?",
      answer:
        "The estimate is calculated automatically from your choices so you know roughly what to expect. We then read your request, ask any questions and send a written quote. Only the quote is a confirmed price, and nothing is paid before you accept it.",
    },
    {
      question: "How do payments work?",
      answer: `A ${paymentTerms.depositPercent}% deposit starts the project and the balance is due before launch. Projects of ${formatPrice(paymentTerms.milestoneThreshold)} or more are paid in three stages instead: ${paymentTerms.milestones.map((step) => `${step.percent}% ${step.label.toLowerCase()}`).join(", ")}. Payments are made through a secure checkout page run by the payment provider. We never see or store your card details.`,
    },
    {
      question: "Who owns the website when it is finished?",
      answer:
        "You do. The website, its content and the accounts it runs on are in your name. You can move it, change it or hire anyone else to work on it.",
    },
    {
      question: "How long does it take?",
      answer:
        "It depends on the theme and on how quickly we receive your text and images. Each theme page shows its typical delivery time, and your quote states the timeline for your project.",
    },
    {
      question: "What happens after launch?",
      answer:
        "The site is yours to run. If you would rather not look after it yourself, the optional care plan covers updates, backups and small content changes each month.",
    },
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad relative">
      <div className="shell">
        <SectionHeader
          index="08"
          label="Questions"
          id="faq-title"
          title={
            <>
              Clear answers, <em className="accent">before you ask.</em>
            </>
          }
        />
        <div className="mt-12 grid md:mt-16 md:grid-cols-12">
          <Reveal className="md:col-span-9 md:col-start-4">
            <div className="border-t border-white/10">
              {questions.map((item) => (
                <details key={item.question} className="faq group border-b border-white/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-light tracking-[-0.01em] text-platinum transition-colors hover:text-snow md:text-2xl [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      aria-hidden="true"
                      className="relative block h-9 w-9 shrink-0 rounded-full border border-white/15 transition-[rotate,border-color] duration-500 ease-expo group-open:rotate-45 group-hover:border-white/45"
                    >
                      <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-current" />
                    </span>
                  </summary>
                  <p className="max-w-3xl pb-7 leading-relaxed text-ash">{item.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
