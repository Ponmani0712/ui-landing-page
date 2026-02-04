import { Zap, Shield, Cpu, Cloud, Sparkles, Lock } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Experience unprecedented speed with our optimized architecture and cutting-edge technology.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and security protocols to keep your data safe and protected.",
  },
  {
    icon: Cpu,
    title: "Powerful Performance",
    description: "Harness the full potential of modern hardware with intelligent resource management.",
  },
  {
    icon: Cloud,
    title: "Cloud Integration",
    description: "Seamlessly sync across all your devices with our robust cloud infrastructure.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Smart automation and intelligent suggestions to enhance your productivity.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your data stays yours. We never share or sell your information.",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-slate-600">
            Built with the latest technology and designed for maximum productivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-8 hover:shadow-lg transition-shadow duration-300 border-slate-200"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
