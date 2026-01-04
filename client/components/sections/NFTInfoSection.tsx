import { ShoppingBag, Search, Box } from "lucide-react";

export function NFTInfoSection() {
  const options = [
    {
      icon: ShoppingBag,
      title: "Sell your NFTs",
      description:
        "Make the money you deserve by selling your rare artworks. Neftly brings you together with buyers who have a strong interest in your art",
      cta: "Start Selling",
      active: true,
    },
    {
      icon: Search,
      title: "Explore rare items",
      description:
        "Unlock the most unique and rare artworks from the best artist in the world that we curated before. We only selected best of the best",
      cta: "Explore Gallery",
      active: false,
    },
    {
      icon: Box,
      title: "Learn about NFT",
      description:
        "Unlock the most unique and rare artworks from the best artist in the world that we curated before. We only selected best of the best",
      cta: "Read Our Blog",
      active: false,
    },
  ];

  return (
    <section className="bg-nft-bg2 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto">
        {/* Title */}
        <div className="px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px] border-b border-nft-neutral-80">
          <h2 className="font-monument text-3xl lg:text-[40px] leading-[120%]">
            <span className="text-nft-neutral-90">NEFTLY AS NFT </span>
            <span className="gradient-text">MARKETPLACE</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {options.map((option, i) => {
            const Icon = option.icon;
            return (
              <div
                key={i}
                className={`p-8 lg:p-12 flex flex-col gap-6 border-r border-nft-neutral-80 last:border-r-0 ${
                  option.active
                    ? "bg-nft-neutral-80 border-nft-neutral-60"
                    : "bg-nft-bg1 border-nft-neutral-80"
                }`}
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-nft-bg1 flex items-center justify-center">
                  <Icon className="w-10 h-10 stroke-[url(#gradient)]" />
                  <svg width="0" height="0">
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="1.29%" stopColor="#016DB0" />
                        <stop offset="99.94%" stopColor="#01FFCA" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4">
                  <h3
                    className={`font-monument text-2xl lg:text-4xl leading-[120%] ${
                      option.active ? "text-nft-neutral-90" : "text-white"
                    }`}
                  >
                    {option.title}
                  </h3>
                  <p
                    className={`text-base font-medium leading-[160%] ${
                      option.active ? "text-nft-neutral-20" : "text-white"
                    }`}
                  >
                    {option.description}
                  </p>
                  <button className="w-full py-2 px-8 bg-nft-primary text-nft-bg1 font-semibold text-base hover:bg-opacity-90 transition-opacity">
                    {option.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
