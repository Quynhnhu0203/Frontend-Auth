import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { UserPlus, LogIn, Shield, Database, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Shield className="size-8 text-blue-600" />
            <span className="text-xl font-semibold">UserAuth System</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">
                <LogIn className="size-4 mr-2" />
                Đăng nhập
              </Button>
            </Link>
            <Link to="/signup">
              <Button>
                <UserPlus className="size-4 mr-2" />
                Đăng ký
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              IA06 - WEB HOMEWORK
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nguyễn Trần Quỳnh Như - 23120069
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/signup">
              <Button size="lg" className="text-lg px-8">
                <UserPlus className="size-5 mr-2" />
                Bắt đầu ngay
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                <LogIn className="size-5 mr-2" />
                Đã có tài khoản?
              </Button>
            </Link>
          </div>
          
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>03/12/2025 - WEB APPLICATION</p>
        </div>
      </footer>
    </div>
  );
}