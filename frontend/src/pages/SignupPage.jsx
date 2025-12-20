import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Wrench, Mail, Lock, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock signup - will be replaced with real API
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Account created successfully! Welcome to ToolSuite.');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0B0D13] bg-topo flex">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-lg bg-[#007AFF] flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ToolSuite</span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Create your account
            </h1>
            <p className="text-[#A0A0A0]">
              Get instant access to 50+ premium tools
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-10 bg-[#1A1D24] border-[#2A2D35] text-white placeholder:text-[#6B7280] focus:border-[#007AFF] h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10 bg-[#1A1D24] border-[#2A2D35] text-white placeholder:text-[#6B7280] focus:border-[#007AFF] h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-10 pr-10 bg-[#1A1D24] border-[#2A2D35] text-white placeholder:text-[#6B7280] focus:border-[#007AFF] h-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full btn-primary h-12 text-base group"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Get Access — $29.95/mo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-[#6B7280] text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-[#007AFF] hover:text-[#61DAFB] transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-[#13161C] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#007AFF] rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#61DAFB] rounded-full opacity-10 blur-3xl" />
        </div>
        
        <div className="relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ALL YOUR TOOLS.
            <br />
            <span className="gradient-text">ONE LOGIN.</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-md mb-8">
            50+ premium tools. Zero downtime. 24/7 support. Save $6,000+ every month.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-xs text-[#6B7280]">Tools</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">4,000+</div>
              <div className="text-xs text-[#6B7280]">Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">$6k+</div>
              <div className="text-xs text-[#6B7280]">Saved/mo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
