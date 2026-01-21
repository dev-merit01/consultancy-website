import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
      <div className="absolute top-1/4 -right-64 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Trusted by 500+ companies worldwide
            </div>

            <h1 className="heading-1 text-primary animate-fade-up animation-delay-100">
              Transform Your Business with{" "}
              <span className="gradient-text">Innovative Solutions</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 animate-fade-up animation-delay-200">
              We help businesses scale, innovate, and succeed with cutting-edge technology and strategic consulting tailored to your unique needs.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up animation-delay-300">
              <Link to="/contact">
                <Button variant="hero" className="w-full sm:w-auto group">
                  Get Started Free
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="heroOutline" className="w-full sm:w-auto group">
                <Play size={18} className="mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 animate-fade-up animation-delay-400">
              <p className="text-sm text-muted-foreground mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 items-center opacity-60">
                <div className="text-2xl font-bold text-primary">Google</div>
                <div className="text-2xl font-bold text-primary">Microsoft</div>
                <div className="text-2xl font-bold text-primary">Amazon</div>
                <div className="text-2xl font-bold text-primary">Meta</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-up animation-delay-200">
            <div className="relative aspect-square max-w-sm sm:max-w-lg mx-auto">
              {/* Main Dashboard Card */}
              <div className="absolute inset-4 sm:inset-8 bg-card rounded-2xl sm:rounded-3xl shadow-2xl border border-border overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                <div className="p-4 sm:p-6 relative z-10">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-accent rounded-md" />
                      </div>
                      <div>
                        <p className="font-semibold text-primary text-xs sm:text-sm">Analytics Dashboard</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground">Real-time metrics</p>
                      </div>
                    </div>
                    <div className="flex gap-1 sm:gap-1.5">
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-400" />
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400" />
                    </div>
                  </div>
                  
                  {/* Mini Stats Row */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5">
                    <div className="bg-secondary/50 rounded-lg p-2 sm:p-3 text-center">
                      <p className="text-sm sm:text-lg font-bold text-primary">2.4K</p>
                      <p className="text-[8px] sm:text-[10px] text-muted-foreground">Users</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-2 sm:p-3 text-center">
                      <p className="text-sm sm:text-lg font-bold text-accent">$84K</p>
                      <p className="text-[8px] sm:text-[10px] text-muted-foreground">Revenue</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-2 sm:p-3 text-center">
                      <p className="text-sm sm:text-lg font-bold text-green-500">+32%</p>
                      <p className="text-[8px] sm:text-[10px] text-muted-foreground">Growth</p>
                    </div>
                  </div>
                  
                  {/* Chart Visualization */}
                  <div className="bg-secondary/30 rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="flex items-end gap-1 sm:gap-2 h-16 sm:h-20">
                      <div className="flex-1 bg-accent/30 rounded-t-sm" style={{ height: '40%' }} />
                      <div className="flex-1 bg-accent/40 rounded-t-sm" style={{ height: '60%' }} />
                      <div className="flex-1 bg-accent/50 rounded-t-sm" style={{ height: '45%' }} />
                      <div className="flex-1 bg-accent/60 rounded-t-sm" style={{ height: '80%' }} />
                      <div className="flex-1 bg-accent/70 rounded-t-sm" style={{ height: '65%' }} />
                      <div className="flex-1 bg-accent rounded-t-sm" style={{ height: '100%' }} />
                      <div className="flex-1 bg-accent/80 rounded-t-sm" style={{ height: '85%' }} />
                    </div>
                    <div className="flex justify-between mt-2 text-[8px] sm:text-[9px] text-muted-foreground">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Notification Card - Hidden on mobile */}
              <div className="hidden sm:block absolute -top-2 -right-2 bg-card p-3 rounded-xl shadow-xl border border-border animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center">
                    <span className="text-green-500 text-sm">✓</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-primary">New Sale!</p>
                    <p className="text-[10px] text-muted-foreground">$1,240.00</p>
                  </div>
                </div>
              </div>
              
              {/* Floating User Card - Hidden on mobile */}
              <div className="hidden sm:block absolute -bottom-2 -left-2 bg-card p-3 rounded-xl shadow-xl border border-border" style={{ animation: 'float 3s ease-in-out infinite 0.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-accent/20 border-2 border-card flex items-center justify-center text-[10px] font-medium">JD</div>
                    <div className="w-7 h-7 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-[10px] font-medium">SK</div>
                    <div className="w-7 h-7 rounded-full bg-green-500/20 border-2 border-card flex items-center justify-center text-[10px] font-medium">+5</div>
                  </div>
                  <p className="text-xs text-muted-foreground">Active now</p>
                </div>
              </div>
              
              {/* Stats Card - Hidden on mobile */}
              <div className="hidden sm:block absolute bottom-16 -right-6 bg-card p-4 rounded-xl shadow-xl border border-border animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <span className="text-green-500 font-bold">↗</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">+147%</p>
                    <p className="text-sm text-muted-foreground">Growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
