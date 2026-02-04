import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-24 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-sm">Now Available</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl tracking-tight">
                The Ultimate Desktop Experience
              </h1>
              <p className="text-xl text-slate-600 max-w-xl">
                Powerful performance meets elegant design. Experience computing like never before with our next-generation desktop solution.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl">50K+</p>
                <p className="text-sm text-slate-600">Active Users</p>
              </div>
              <div className="h-12 w-px bg-slate-200"></div>
              <div>
                <p className="text-3xl">4.9/5</p>
                <p className="text-sm text-slate-600">User Rating</p>
              </div>
              <div className="h-12 w-px bg-slate-200"></div>
              <div>
                <p className="text-3xl">99.9%</p>
                <p className="text-sm text-slate-600">Uptime</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1763191213523-1489179a1088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZXNrdG9wJTIwY29tcHV0ZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcwMTc3NTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern desktop workspace"
              className="relative rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
