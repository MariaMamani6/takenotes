import { Link, Outlet } from "react-router";
import { Button } from "./Button";

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/dashboard">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 hover:text-gray-700 transition">
                Notes Dashboard
              </h1>
            </Link>
            
            <nav className="flex gap-2">
              <Link to="/dashboard">
                <Button variant="secondary" size="sm">Dashboard</Button>
              </Link>
              <Link to="/notes/create">
                <Button variant="primary" size="sm">
                  <span className="hidden sm:inline">+ New Note</span>
                  <span className="sm:hidden">+</span>
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center text-xs sm:text-sm text-gray-600">
          <p>&copy; 2025 Take Notes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};