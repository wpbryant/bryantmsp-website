import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Lori Finney",
    role: "Multi-Dealer E-Commerce Director",
    image: "https://williambryant.com/wp-content/uploads/2025/08/1674600869022-300x300.jpg",
    content:
      "I had the chance to met him and work with him this year. As a trainer for eLeads, he came to the rescue for us making a quick trip to the dealerships to help with several issues for our sales managers. William handled it great, got the issues settled had them on same page with him before he left. – That is a BIG task!",
    rating: 5,
  },
  {
    name: "Champ Covington",
    role: "VP of Strategic Development",
    image: "https://williambryant.com/wp-content/uploads/2025/08/linkedin-logo-linkedin-logo-transparent-linkedin-icon-transparent-free-free-png-944779268-300x300.png",
    content:
      "William is a detailed internet manager who has a keen sense of a customers needs and wants. He is a striaght-shooter and someone who is honest in his approach to selling.",
    rating: 5,
  },
  {
    name: "Glen Woodfin",
    role: "Website Designer & SEO Consultant",
    image: "https://williambryant.com/wp-content/uploads/2025/08/1516291850044-300x300.jpeg",
    content:
      "William is a self starter and has an incredible attention to details. In his early 20s, he innovated an internet marketing system for a local dealership and had great success leading to a management position. Though I’m over 20 years his senior, I’ve learned much from his perspective. His wisdom is beyond his years.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold"
          >
            Loved by{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              developers
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            See what our customers are saying about us
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="testimonial-card p-6 rounded-2xl border bg-card"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
