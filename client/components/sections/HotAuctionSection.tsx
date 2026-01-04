import { ChevronLeft, ChevronRight, Heart, Share2, MoreHorizontal } from "lucide-react";

export function HotAuctionSection() {
  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 lg:mb-12">
          <h2 className="font-monument text-2xl sm:text-3xl lg:text-[40px] leading-[120%]">
            <span className="text-white">HOT </span>
            <span className="gradient-text">AUCTION</span>
          </h2>

          {/* Navigation */}
          <div className="flex gap-2">
            <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="border border-nft-neutral-80 p-4 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-[368px_1fr_322px] gap-8">
            {/* Description */}
            <div className="flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <h3 className="font-monument text-2xl lg:text-4xl text-white leading-[120%]">
                  The Lifelines
                </h3>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                  <p className="text-nft-neutral-90 text-sm">
                    by <span className="font-medium">Max Aarons</span>
                  </p>
                </div>

                <p className="text-nft-neutral-10 text-base leading-[160%]">
                  When I open my eyes and see the lines that live on the life I left behind
                  I feel disconnected from the place that I call home When I try to rewind,
                  I can't design a way to go back to that place and time I remember that
                  moment that changed everything I know
                </p>

                <div className="flex flex-col gap-2">
                  <p className="text-nft-neutral-40 text-base">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 border border-nft-neutral-80 bg-nft-bg1 text-white text-sm">
                      #Netfly
                    </span>
                    <span className="px-2 py-1 border border-nft-neutral-80 bg-nft-bg1 text-white text-sm">
                      #Rare
                    </span>
                    <span className="px-2 py-1 border border-nft-neutral-80 bg-nft-bg1 text-white text-sm">
                      #Art
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-nft-neutral-40 text-base">Views: 10k</p>
                <div className="flex gap-2">
                  <button className="px-3 py-2 border border-nft-primary bg-nft-bg1 flex items-center gap-2 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
                    <Heart className="w-4 h-4 text-white" />
                    <span className="text-white text-sm font-semibold">1.k</span>
                  </button>
                  <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
                    <Share2 className="w-4 h-4 text-white" />
                  </button>
                  <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="flex items-center justify-center bg-gradient-to-br from-orange-400 via-blue-500 to-cyan-400 min-h-[400px] lg:min-h-[579px]">
              <div className="text-white text-center p-8">
                <p className="text-xl opacity-50">[Artwork Image]</p>
              </div>
            </div>

            {/* Auction Info */}
            <div className="bg-nft-bg2 border-l border-nft-neutral-80 p-6 lg:p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div className="flex justify-between">
                  <div className="flex flex-col gap-2">
                    <p className="text-nft-neutral-20 text-base font-medium">Current Price</p>
                    <p className="font-monument text-xl text-white">1.00 ETH</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-nft-neutral-20 text-base font-medium">Auction Ending in</p>
                    <p className="font-monument text-xl text-white">14:45</p>
                  </div>
                </div>

                <button className="w-full py-2 px-8 bg-nft-primary text-nft-bg1 font-semibold text-base hover:bg-opacity-90 transition-opacity">
                  Place a Bid
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-nft-neutral-20 text-lg">10 people already bidded</p>
                
                <div className="flex flex-col gap-4 max-h-[256px] overflow-y-auto pr-2">
                  {[
                    { eth: "1.00", user: "@JorgeLRZ" },
                    { eth: "0.90", user: "@Gregorz" },
                    { eth: "0.82", user: "@LaylazR9" },
                    { eth: "0.79", user: "@Mortaly" },
                  ].map((bid, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400" />
                      <div className="flex flex-col">
                        <p className="text-white font-bold text-base">{bid.eth} ETH</p>
                        <p className="text-nft-neutral-10 text-base opacity-80">{bid.user}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-nft-neutral-40 text-sm opacity-80 leading-[160%]">
                  By placing a bid, we reserve funds from your Ethereum account till the
                  end of the auction
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
