import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { toolCategories } from '../../data/mock';
import { Button } from '../ui/button';

const ToolsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  const allTools = activeCategory === 'all'
    ? toolCategories.flatMap(cat => cat.tools.map(tool => ({ ...tool, category: cat.name })))
    : toolCategories.find(cat => cat.id === activeCategory)?.tools || [];

  return (
    <section id="tools" className="py-24 bg-[#13161C] relative">
      <div className="container-ts relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-sm font-medium mb-4">
            50+ Premium Tools
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What's <span className="gradient-text">Included</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Access all the tools you need to build, grow, and scale your online business. Worth over $6,000/month individually.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Button
            variant={activeCategory === 'all' ? 'default' : 'outline'}
            className={`rounded-full px-6 ${
              activeCategory === 'all' 
                ? 'bg-[#007AFF] text-white' 
                : 'btn-secondary'
            }`}
            onClick={() => setActiveCategory('all')}
          >
            All Tools
          </Button>
          {toolCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'outline'}
              className={`rounded-full px-6 ${
                activeCategory === category.id 
                  ? 'bg-[#007AFF] text-white' 
                  : 'btn-secondary'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {allTools.map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              className="group p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35] card-hover flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-[#0B0D13] border border-[#2A2D35] flex items-center justify-center text-[#A0A0A0] group-hover:text-[#007AFF] group-hover:border-[#007AFF]/30 transition-all">
                {getIcon(tool.icon)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium truncate">{tool.name}</h4>
                <p className="text-[#007AFF] text-sm font-medium">{tool.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#6B7280] text-sm mb-4">
            All tools included in your subscription. No extra fees.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#007AFF]/10 text-[#007AFF]">
            <LucideIcons.Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New tools added every month</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
