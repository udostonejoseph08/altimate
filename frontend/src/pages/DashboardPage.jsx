import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, LogOut, Settings, User, Crown, ExternalLink } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Button } from '../components/ui/button';
import { toolCategories } from '../data/mock';

const DashboardPage = () => {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    plan: 'VIP Access',
    moneySaved: '$6,240'
  };

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  const allTools = toolCategories.flatMap(cat => 
    cat.tools.map(tool => ({ ...tool, category: cat.name }))
  );

  return (
    <div className="min-h-screen bg-[#0B0D13]">
      {/* Header */}
      <header className="bg-[#1A1D24] border-b border-[#2A2D35]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-[#007AFF] flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ToolSuite</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#007AFF]/10 text-[#007AFF]">
              <Crown className="w-4 h-4" />
              <span className="text-sm font-medium">{user.plan}</span>
            </div>
            <Button variant="ghost" size="icon" className="text-[#A0A0A0] hover:text-white hover:bg-[#2A2D35]">
              <Settings className="w-5 h-5" />
            </Button>
            <Link to="/">
              <Button variant="ghost" size="icon" className="text-[#A0A0A0] hover:text-white hover:bg-[#2A2D35]">
                <LogOut className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Welcome back, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-[#A0A0A0]">
            Total money saved: <span className="text-green-400 font-semibold">{user.moneySaved}</span>
          </p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35]">
            <div className="text-2xl font-bold text-white">50+</div>
            <div className="text-sm text-[#6B7280]">Tools Available</div>
          </div>
          <div className="p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35]">
            <div className="text-2xl font-bold gradient-text">{user.moneySaved}</div>
            <div className="text-sm text-[#6B7280]">Saved This Month</div>
          </div>
          <div className="p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35]">
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-sm text-[#6B7280]">Uptime</div>
          </div>
          <div className="p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35]">
            <div className="text-2xl font-bold text-white">24/7</div>
            <div className="text-sm text-[#6B7280]">Support</div>
          </div>
        </div>

        {/* Tools by category */}
        {toolCategories.map((category) => (
          <div key={category.id} className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              {category.name}
              <span className="text-xs font-normal text-[#6B7280] px-2 py-0.5 rounded-full bg-[#2A2D35]">
                {category.tools.length} tools
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {category.tools.map((tool, index) => (
                <button
                  key={`${tool.name}-${index}`}
                  className="group p-4 rounded-xl bg-[#1A1D24] border border-[#2A2D35] card-hover flex items-center gap-4 text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#0B0D13] border border-[#2A2D35] flex items-center justify-center text-[#A0A0A0] group-hover:text-[#007AFF] group-hover:border-[#007AFF]/30 transition-all">
                    {getIcon(tool.icon)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium truncate">{tool.name}</h4>
                    <p className="text-[#007AFF] text-sm font-medium">{tool.price} value</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#6B7280] group-hover:text-[#007AFF] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default DashboardPage;
