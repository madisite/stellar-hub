export function HeroSection() {
  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_356px]">
          {/* Main Content */}
          <div className="relative px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px] border-b lg:border-b-0 lg:border-r border-nft-neutral-80 min-h-[597px]">
            {/* Title */}
            <div className="mb-8 lg:mb-12">
              <h1 className="font-monument text-4xl sm:text-5xl lg:text-[80px] leading-[120%] text-white mb-4">
                THE WORLD OF
              </h1>
              <h1 className="font-monument text-4xl sm:text-5xl lg:text-[80px] leading-[120%] gradient-text text-center lg:text-left lg:ml-[268px]">
                SUPER RARE
              </h1>
              <h1 className="font-monument text-4xl sm:text-5xl lg:text-[80px] leading-[120%] gradient-text text-center lg:text-right">
                ARTWORK
              </h1>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-start gap-6 sm:gap-8 lg:gap-[68px] mb-12 lg:mb-20 justify-center lg:justify-start">
              <div className="flex flex-col gap-2 min-w-[120px]">
                <div className="font-monument text-3xl lg:text-[40px] leading-[120%] text-white">
                  3.1 m
                </div>
                <div className="text-nft-neutral-20 text-base lg:text-xl">
                  Art stored
                </div>
              </div>
              <div className="flex flex-col gap-2 min-w-[120px]">
                <div className="font-monument text-3xl lg:text-[40px] leading-[120%] text-white">
                  250 k
                </div>
                <div className="text-nft-neutral-20 text-base lg:text-xl">
                  Rare Art
                </div>
              </div>
              <div className="flex flex-col gap-2 min-w-[120px]">
                <div className="font-monument text-3xl lg:text-[40px] leading-[120%] text-white">
                  148 k
                </div>
                <div className="text-nft-neutral-20 text-base lg:text-xl">
                  Professional Artists
                </div>
              </div>
              <div className="flex flex-col gap-2 min-w-[120px]">
                <div className="font-monument text-3xl lg:text-[40px] leading-[120%] text-white">
                  500 k
                </div>
                <div className="text-nft-neutral-20 text-base lg:text-xl">
                  Users active daily
                </div>
              </div>
            </div>

            {/* CTA Button - positioned at bottom */}
            <div className="lg:absolute lg:bottom-0 lg:left-0">
              <button className="w-full lg:w-[323px] h-[180px] bg-nft-primary hover:bg-opacity-90 transition-opacity flex items-center justify-center">
                <span className="font-monument text-xl text-nft-bg1">
                  Discover more
                </span>
              </button>
            </div>
          </div>

          {/* CTA Sidebar */}
          <div className="bg-nft-bg1 px-8 lg:px-12 py-12 lg:py-[88px] border-l border-nft-neutral-80 flex items-center">
            <p className="text-nft-neutral-10 text-lg lg:text-xl leading-[160%] max-w-[220px]">
              Welcome to the world of rare digital art. explore the best art from
              hand-picked digital artist out there and find the hidden gem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
