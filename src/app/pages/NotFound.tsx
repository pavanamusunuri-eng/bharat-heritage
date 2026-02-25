import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF9933]/10 via-white to-[#138808]/10 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <div className="text-9xl font-bold bg-gradient-to-r from-[#FF9933] to-[#800000] bg-clip-text text-transparent">
            404
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-xl text-gray-600 mb-8">
          Oops! It seems this heritage site hasn't been discovered yet. The page you're looking for doesn't exist.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="bg-[#FF9933] hover:bg-[#e68a2e] gap-2">
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
          <Link to="/explore">
            <Button size="lg" variant="outline" className="gap-2">
              <Search className="w-5 h-5" />
              Explore Monuments
            </Button>
          </Link>
        </div>

        <div className="mt-12 text-6xl animate-bounce">
          🏛️
        </div>
      </div>
    </div>
  );
}
