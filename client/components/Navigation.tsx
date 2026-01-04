import { Logo } from "./Logo";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Search */}
          <div className="flex items-center gap-6 lg:gap-10 flex-1 min-w-0">
            <Logo />
            
            <div className="hidden md:flex items-center gap-2.5 px-4 py-2 border-2 border-nft-neutral-80 bg-nft-bg1 flex-1 max-w-[386px]">
              <Search className="w-6 h-6 text-nft-neutral-10 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search by tags, themes, artists, etc"
                className="bg-transparent border-none outline-none text-nft-neutral-40 text-base w-full placeholder:text-nft-neutral-40"
              />
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors">
                Discover
              </a>
              <button className="flex items-center gap-1 text-white font-medium text-base hover:text-nft-primary transition-colors">
                Activity
                <ChevronDown className="w-5 h-5" />
              </button>
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors">
                Forum
              </a>
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors">
                Blog
              </a>
            </nav>

            <Link to="/connect-wallet">
              <Button
                variant="outline"
                className="border-nft-primary bg-nft-bg1 text-nft-neutral-90 hover:bg-nft-primary hover:text-nft-bg1 transition-colors px-8 py-2 text-base font-semibold"
              >
                Connect Wallet
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <Link to="/connect-wallet">
              <Button
                variant="outline"
                size="sm"
                className="border-nft-primary bg-nft-bg1 text-nft-neutral-90"
              >
                Connect
              </Button>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-nft-neutral-80 pt-4">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors py-2">
                Discover
              </a>
              <button className="flex items-center gap-1 text-white font-medium text-base hover:text-nft-primary transition-colors py-2">
                Activity
                <ChevronDown className="w-5 h-5" />
              </button>
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors py-2">
                Forum
              </a>
              <a href="#" className="text-nft-neutral-10 font-medium text-base hover:text-nft-primary transition-colors py-2">
                Blog
              </a>
              
              {/* Mobile Search */}
              <div className="flex items-center gap-2.5 px-4 py-2 border-2 border-nft-neutral-80 bg-nft-bg1 mt-2">
                <Search className="w-6 h-6 text-nft-neutral-10 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-none outline-none text-nft-neutral-40 text-base w-full placeholder:text-nft-neutral-40"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
