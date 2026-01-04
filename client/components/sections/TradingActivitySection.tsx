import { Hand, Flame, Tag } from "lucide-react";

export function TradingActivitySection() {
  const activities = [
    {
      type: "Auction",
      icon: Hand,
      item: "Tinetti POMA",
      price: "0.22 ETH",
      from: "MR. FR13NDZ",
      to: "LUCHO",
      time: "2 seconds",
      highlighted: true,
    },
    {
      type: "Offer",
      icon: Flame,
      item: "Zorgpad Stervensf...",
      price: "0.22 ETH",
      from: "MR. FR13NDZ",
      to: "LUCHO",
      time: "2 seconds",
      highlighted: false,
    },
    {
      type: "Purchase",
      icon: Tag,
      item: "Delirum Observatie...",
      price: "0.22 ETH",
      from: "MR. FR13NDZ",
      to: "LUCHO",
      time: "2 seconds",
      highlighted: true,
    },
    {
      type: "Purchase",
      icon: Tag,
      item: "Crazy Lizard Army",
      price: "0.22 ETH",
      from: "MR. FR13NDZ",
      to: "LUCHO",
      time: "2 seconds",
      highlighted: false,
    },
  ];

  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px]">
        <h2 className="font-monument text-3xl lg:text-[40px] leading-[120%] mb-8">
          <span className="text-white">REAL-TIME </span>
          <span className="gradient-text">TRAFFIC INSIDE</span>
        </h2>

        {/* Trading Table */}
        <div className="border border-nft-neutral-80 overflow-x-auto">
          {/* Header */}
          <div className="grid grid-cols-6 gap-6 px-8 py-3 border-b border-nft-neutral-80 text-sm text-nft-neutral-40 min-w-[800px]">
            <div>Event</div>
            <div>Item</div>
            <div>Price</div>
            <div>From</div>
            <div>To</div>
            <div>Date</div>
          </div>

          {/* Rows */}
          <div className="min-w-[800px]">
            {activities.map((activity, i) => {
              const Icon = activity.icon;
              return (
                <div
                  key={i}
                  className={`grid grid-cols-6 gap-6 px-8 py-3 items-center ${
                    activity.highlighted ? "bg-nft-accents-dark-purple" : "bg-nft-bg1"
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <Icon className="w-4 h-4 text-white" />
                    <span className="text-white text-base">{activity.type}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-400 rounded flex-shrink-0" />
                    <span className="text-white text-base truncate">{activity.item}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <svg width="15" height="20" viewBox="0 0 15 20" fill="none">
                        <path
                          d="M7.5 0L0 10L7.5 13.5L15 10L7.5 0Z"
                          fill="white"
                          opacity="0.6"
                        />
                        <path d="M7.5 14.5L0 11L7.5 20L15 11L7.5 14.5Z" fill="white" />
                      </svg>
                    </div>
                    <span className="text-white text-base">{activity.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-400" />
                    <span className="text-white text-base truncate">{activity.from}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-teal-400" />
                    <span className="text-white text-base truncate">{activity.to}</span>
                  </div>
                  <div>
                    <span className="text-white text-base">{activity.time}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Loading indicator */}
          <div className="flex items-center justify-center py-4 border-t border-nft-neutral-80">
            <div className="animate-spin w-6 h-6">
              <svg
                className="text-nft-neutral-60"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
