import { Logo } from "./Logo";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-nft-bg2 border-t border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-16">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-8 max-w-[320px]">
            <Logo />
            <p className="text-white text-2xl font-bold font-epilogue leading-[120%]">
              The New Creative Economy.
            </p>
          </div>

          {/* Menu Columns */}
          <div className="flex flex-wrap gap-12 lg:gap-16">
            {/* Stacks */}
            <div className="flex flex-col gap-5">
              <h3 className="text-white font-medium text-base">Stacks</h3>
              <div className="flex flex-col gap-6">
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Discover
                </a>
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Connect wallet
                </a>
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Create item
                </a>
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-5">
              <h3 className="text-white font-medium text-base">Info</h3>
              <div className="flex flex-col gap-6">
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Download
                </a>
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Demos
                </a>
                <a href="#" className="text-nft-neutral-20 text-base hover:text-nft-primary transition-colors">
                  Support
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-5 flex-1 min-w-[280px] max-w-[352px]">
              <h3 className="text-white font-medium text-base">Join Newsletter</h3>
              <div className="flex flex-col gap-6">
                <p className="text-white text-base">
                  Subscribe our newsletter to get more free design course and resource
                </p>
                <div className="flex items-center border-2 border-nft-neutral-80 p-0.5">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2.5 bg-transparent border-none outline-none text-white placeholder:text-nft-neutral-40"
                  />
                  <button className="bg-nft-primary p-2.5 hover:bg-opacity-90 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-nft-bg1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-nft-neutral-80 opacity-70">
          <p className="text-white text-sm">
            Copyright © 2021 UI8 LLC. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
