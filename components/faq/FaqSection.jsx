import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const defaultFaqs = [
  {
    question: "How can I make a donation?",
    answer:
      "You can donate online through our secure donation form, choose a campaign on our Donations page, or contact us for bank transfer and cheque options. All donations are tax-deductible where applicable.",
  },
  {
    question: "Where does my donation go?",
    answer:
      "Your donation supports our programs in education, health & care, emergency aid, and community support. You can choose a specific campaign or give to our general fund to help where it's needed most.",
  },
  {
    question: "Is my donation secure?",
    answer:
      "Yes. We use industry-standard encryption and secure payment processing. We never store your full payment details. You can also donate via bank transfer or post a cheque if you prefer.",
  },
  {
    question: "Can I volunteer with Khidmateinsaniyat?",
    answer:
      "Absolutely. We welcome volunteers for fieldwork, fundraising, and office support. Visit our Events page to meet our team and fill out the contact form to express your interest. We'll get back to you with current opportunities.",
  },
  {
    question: "How do I get a receipt for my donation?",
    answer:
      "For online donations, you'll receive an email receipt immediately. For other methods, we send a receipt within 10 working days. Contact us at hello@khidmateinsaniyat.org if you need a duplicate or have not received one.",
  },
];

export function FaqSection({ faqs = defaultFaqs,  id = "faq" }) {
  return (
    <section id={id} className="py-10 lg:py-18 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-3 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-center mb-12 text-base md:text-lg">
            Quick answers to common questions about donating and getting
            involved.
          </p>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl bg-white shadow-sm overflow-hidden last:border-b last:border-border"
              >
                <AccordionTrigger className="text-left font-semibold text-secondary text-base md:text-lg p-4 hover:no-underline hover:bg-muted/30 rounded-t-xl">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base md:text-lg px-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
