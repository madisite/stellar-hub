import { ChevronDown, ArrowUpRight, Instagram, Facebook, Twitter, CheckCircle2 } from "lucide-react";

export function ArtistsSection() {
  const artists = [
    { name: "MR. FR13NDZ", arts: "24", eth: "1.20", featured: true },
    { name: "Andy Robertson", arts: "23", eth: "1.20" },
    { name: "Anna Obradovic", arts: "24", eth: "1.20" },
    { name: "Raul Escudero", arts: "56", eth: "1.20" },
    { name: "Renato Tabarez", arts: "43", eth: "1.20" },
    { name: "Alex McAlister", arts: "21", eth: "1.20" },
    { name: "Nina Lorenzo", arts: "16", eth: "1.20" },
  ];

  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[508px_1fr_474px]">
        {/* Left Sidebar - Filters */}
        <div className="bg-nft-bg2 border-r border-nft-neutral-80 px-6 lg:px-[88px] py-12 lg:py-[88px] flex flex-col justify-between">
          <div className="flex flex-col gap-9">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-monument text-3xl lg:text-[40px] leading-[120%] text-nft-neutral-0">
                OUR ARTISTS
              </h2>
              <div className="flex items-center gap-3">
                <h3 className="font-monument text-3xl lg:text-[40px] leading-[120%] gradient-text">
                  TODAY
                </h3>
                <div className="w-10 h-10 rounded-full bg-nft-accents-dark-green flex items-center justify-center">
                  <ChevronDown className="w-5 h-5 text-nft-primary" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-nft-neutral-10 text-base">Most Selling</p>
              <div className="flex items-center gap-3">
                <div className="w-[41px] h-0.5 bg-nft-primary" />
                <p className="text-nft-primary text-xl font-medium">Most Earning</p>
              </div>
              <p className="text-nft-neutral-10 text-base">Most Followed</p>
              <p className="text-nft-neutral-10 text-base">Most Favorited</p>
            </div>
          </div>

          <button className="flex items-center gap-2 text-nft-primary font-medium hover:underline">
            More Artists
            <ArrowUpRight className="w-6 h-6" />
          </button>
        </div>

        {/* Middle - Artist List */}
        <div className="border-r border-nft-neutral-80 px-6 lg:px-8 py-12 lg:py-[88px]">
          <div className="flex flex-col gap-6">
            {artists.map((artist, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 hover:bg-nft-neutral-80 hover:bg-opacity-20 transition-colors px-4 -mx-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-purple-400" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-[1.5px] border-nft-neutral-80 bg-nft-primary-dark flex items-center justify-center">
                      <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <p className={`text-base font-medium ${i === 0 ? "text-nft-primary" : "text-white"}`}>
                      {artist.name}
                    </p>
                    <p className="text-nft-neutral-20 text-base">{artist.arts} Arts</p>
                  </div>
                </div>
                <p className="text-nft-neutral-20 text-base">{artist.eth} ETH</p>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="mt-8 flex justify-end">
            <div className="w-1 h-32 bg-nft-primary bg-opacity-40 relative">
              <div className="absolute top-0 w-1 h-8 bg-nft-primary" />
            </div>
          </div>
        </div>

        {/* Right - Featured Artist */}
        <div className="px-6 lg:pr-[78px] py-12 lg:py-0 flex flex-col">
          <div className="h-[375px] bg-gradient-to-br from-green-900 via-black to-green-700 flex items-center justify-center">
            <p className="text-white text-xl opacity-50">[Artist Cover]</p>
          </div>

          <div className="flex flex-col gap-6 px-0 lg:px-8 py-8 lg:py-12">
            <div className="flex flex-col gap-3">
              <h3 className="font-monument text-2xl lg:text-[28px] leading-[120%] text-white">
                MR. FR13NDZ
              </h3>
              <div className="flex items-center gap-6">
                <p className="text-xl font-medium gradient-text">@FR13NDZ</p>
                <p className="text-nft-neutral-10 text-xl">0x63fc...5f27</p>
              </div>
              <p className="text-nft-neutral-20 text-base leading-[160%]">
                Digital Artist based in the UK. Known mainly for cover artworks created
                for some of Hip-Hops biggest names.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-4">
                <button className="hover:text-nft-primary transition-colors">
                  <Instagram className="w-6 h-6 text-white" />
                </button>
                <button className="hover:text-nft-primary transition-colors">
                  <Facebook className="w-6 h-6 text-white" />
                </button>
                <button className="hover:text-nft-primary transition-colors">
                  <Twitter className="w-6 h-6 text-white" />
                </button>
              </div>
              <button className="flex items-center gap-2 text-nft-primary font-medium hover:underline">
                View Artwork
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
