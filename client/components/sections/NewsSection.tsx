import { ChevronLeft, ChevronRight } from "lucide-react";

export function NewsSection() {
  const news = [
    {
      category: "NFT Update",
      title: "Electric Artefacts x Sven Eberwein",
      date: "June 8, 2021",
      categoryColor: "text-nft-accents-light-pink",
    },
    {
      category: "NFT Update",
      title: "Harrison Bader Rare NFT Series",
      date: "June 8, 2021",
      categoryColor: "text-nft-accents-light-pink",
    },
    {
      category: "Tips & Trick",
      title: "The beginner's guide to creating & selling digit...",
      date: "June 8, 2021",
      categoryColor: "text-nft-accents-light-pink",
    },
    {
      category: "NFT Update",
      title: "Decentralizing NFT metadata on OpenSea",
      date: "June 8, 2021",
      categoryColor: "text-nft-accents-light-pink",
    },
  ];

  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-monument text-3xl lg:text-[36px] leading-[120%]">
            <span className="text-white">TODAY'S </span>
            <span className="gradient-text">UPDATE</span>
          </h2>

          <div className="flex gap-2">
            <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button className="p-2.5 border border-nft-primary bg-nft-bg1 hover:bg-nft-primary hover:bg-opacity-10 transition-colors">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {news.map((item, i) => (
            <div
              key={i}
              className="border border-nft-neutral-80 bg-nft-bg1 hover:border-nft-primary transition-colors group"
            >
              {/* Image */}
              <div className="h-[183px] bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 flex items-center justify-center">
                <p className="text-white text-lg opacity-50">[News {i + 1}]</p>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col gap-0.5">
                <p className={`text-sm font-bold uppercase ${item.categoryColor}`}>
                  {item.category}
                </p>
                <h3 className="text-white font-medium text-xl leading-[120%] tracking-wide line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-nft-neutral-20 text-sm">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
