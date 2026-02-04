import { Card } from "./ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "This desktop solution has transformed how our team works. The performance is incredible and the interface is beautifully designed.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Product Designer",
    content: "I've tried many desktop solutions, but this one stands out. The attention to detail and user experience is unmatched.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Software Engineer",
    content: "Finally, a desktop that can keep up with my workflow. Fast, reliable, and packed with features I actually use.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Loved by thousands of users
          </h2>
          <p className="text-xl text-slate-600">
            See what our customers have to say about their experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 border-slate-200">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-6">{testimonial.content}</p>
              <div>
                <p className="font-medium">{testimonial.name}</p>
                <p className="text-sm text-slate-600">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
