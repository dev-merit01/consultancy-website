import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What industries do you specialize in?",
    answer: "We work across a diverse range of industries including technology, healthcare, finance, retail, manufacturing, and professional services. Our consultants bring deep expertise in each sector to deliver tailored solutions that address your unique challenges."
  },
  {
    question: "How long does a typical engagement take?",
    answer: "Engagement timelines vary based on scope and complexity. A strategic assessment typically takes 2-4 weeks, while full digital transformation projects can span 3-12 months. We'll provide a detailed timeline during our initial consultation based on your specific needs."
  },
  {
    question: "What makes Apex different from other consulting firms?",
    answer: "Our approach combines data-driven insights with hands-on implementation. Unlike traditional consultants who deliver reports and leave, we partner with you through execution. Our 98% client satisfaction rate and proven track record of 40% average efficiency gains speak to our commitment to results."
  },
  {
    question: "Do you offer ongoing support after project completion?",
    answer: "Absolutely. We offer flexible support packages ranging from monthly check-ins to dedicated ongoing partnerships. Many clients choose our retainer model for continuous optimization and access to our team's expertise as their business evolves."
  },
  {
    question: "How do you measure success and ROI?",
    answer: "We establish clear KPIs at the start of every engagement aligned with your business objectives. Our analytics dashboard provides real-time visibility into progress, and we conduct quarterly reviews to measure impact. On average, clients see 3-5x ROI within the first year."
  },
  {
    question: "Can you work with our existing technology stack?",
    answer: "Yes, we're technology-agnostic and experienced with all major platforms and tools. Whether you're on legacy systems or cutting-edge cloud infrastructure, we'll integrate seamlessly and recommend enhancements only when they deliver clear value."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer flexible pricing including project-based fees, monthly retainers, and value-based arrangements tied to outcomes. During our discovery call, we'll understand your budget and goals to recommend the most suitable structure for your situation."
  },
  {
    question: "How do we get started?",
    answer: "Simply schedule a free 30-minute discovery call through our contact page. We'll discuss your challenges, goals, and how we can help. From there, we'll provide a detailed proposal within 48 hours with no obligation to proceed."
  }
];

const FAQ = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="heading-2 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Get answers to common questions about our services, process, and how we can help transform your business.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background rounded-xl px-6 border border-border/50 shadow-sm"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5 text-base font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
