import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Check } from "lucide-react";

const benefits = [
  "Intuitive user interface designed for efficiency",
  "Seamless integration with popular tools",
  "Real-time collaboration features",
  "Advanced customization options",
  "24/7 customer support",
];

export function Showcase() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1693596936248-8fab255a3de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMGxhcHRvcCUyMG1pbmltYWxpc3QlMjBkZXNrfGVufDF8fHx8MTc3MDE3NzU5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Sleek workspace"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm">
              Why Choose Us
            </div>
            <h2 className="text-4xl lg:text-5xl">
              Designed for modern professionals
            </h2>
            <p className="text-xl text-slate-600">
              We've built the perfect desktop solution for teams and individuals who demand the best.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-lg text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
