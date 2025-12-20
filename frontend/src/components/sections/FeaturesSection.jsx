import React from 'react';
import * as LucideIcons from 'lucide-react';
import { features } from '../../data/mock';

const FeaturesSection = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : null;
  };

  return (
    <section id="features" className="py-24 bg-[#0B0D13] relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2D35] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2D35] to-transparent" />
      </div>

      <div className="container-ts relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-sm font-medium mb-4">
            Why ToolSuite?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything You Need.
            <span className="gradient-text"> Nothing You Don't.</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Stop paying for scattered subscriptions. Get instant access to 50+ premium tools with one simple login.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`p-6 rounded-2xl bg-[#1A1D24] border border-[#2A2D35] card-hover opacity-0 animate-fade-in-up stagger-${index + 1}`}
              style={{ animationFillMode: 'forwards', animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#007AFF]/10 flex items-center justify-center text-[#007AFF] mb-4">
                {getIcon(feature.icon)}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-[#A0A0A0] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-[#1A1D24] to-[#13161C] border border-[#2A2D35]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">2 min</div>
              <div className="text-sm text-[#6B7280]">Setup Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">99.9%</div>
              <div className="text-sm text-[#6B7280]">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-[#6B7280]">Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">$6,000+</div>
              <div className="text-sm text-[#6B7280]">Saved Monthly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
