import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Apex transformed our entire operation. We saw a 200% increase in efficiency within the first quarter.",
    author: "Sarah Masango",
    role: "CEO, TechFlow Inc.",
    rating: 5,
  },
  {
    quote: "The level of support and expertise we received was exceptional. They truly understand business needs.",
    author: "Michael Rodingo",
    role: "CTO, InnovateCo",
    rating: 5,
  },
  {
    quote: "Working with Apex was a game-changer. Their solutions are elegant, powerful, and scalable.",
    author: "Emily Wangu",
    role: "Director, GlobalTech",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="heading-2 text-primary mb-4">
            Loved by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our clients have to say about their experience working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="p-8 rounded-2xl bg-card border border-border hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg text-foreground mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-primary">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
