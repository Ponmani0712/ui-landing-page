import { Button } from "./ui/button";
import { Menu } from "lucide-react";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="text-2xl">DesktopPro</div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-slate-700 hover:text-slate-900 transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-slate-700 hover:text-slate-900 transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-slate-700 hover:text-slate-900 transition-colors">
                About
              </a>
              <a href="#contact" className="text-slate-700 hover:text-slate-900 transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">
              Sign In
            </Button>
            <Button>
              Get Started
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
