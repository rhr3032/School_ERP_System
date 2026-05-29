import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { mockUsers } from '../data/mock-users';
import useAuthStore from '../store/auth-store';
import { GraduationCap, Mail, Lock, AlertCircle } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = mockUsers[email];
    if (user && user.password === password) {
      const { password: _, ...userWithoutPassword } = user;
      login(userWithoutPassword);
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  const quickLogin = (userEmail: string) => {
    const user = mockUsers[userEmail];
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      login(userWithoutPassword);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden md:flex flex-col justify-center space-y-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-4 rounded-2xl shadow-lg">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                SchoolERP
              </h1>
              <p className="text-sm text-gray-600">Management System</p>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back!
            </h2>
            <p className="text-gray-600 text-lg">
              Enterprise-level School Management System for modern educational institutions
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-800">Student Management</h3>
                <p className="text-sm text-gray-600">Track & manage students</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-800">Fee Collection</h3>
                <p className="text-sm text-gray-600">Automated billing system</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-800">Attendance</h3>
                <p className="text-sm text-gray-600">Real-time tracking</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-800">Reports</h3>
                <p className="text-sm text-gray-600">Analytics & insights</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="shadow-2xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access the ERP system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@school.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="/forgot-password" className="text-sm text-blue-600 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg">
                Sign In
              </Button>
            </form>

            {/* Quick Login Demo Accounts */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">
                    Quick Login (Demo)
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('admin@school.com')}
                  className="text-xs"
                >
                  Admin
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('teacher@school.com')}
                  className="text-xs"
                >
                  Teacher
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('student@school.com')}
                  className="text-xs"
                >
                  Student
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('accountant@school.com')}
                  className="text-xs"
                >
                  Accountant
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-xs text-gray-500">
              © 2026 SchoolERP. All rights reserved.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
