import { Heart, CheckCircle2 } from "lucide-react";

export function GallerySection() {
  const artworks = [
    {
      title: "Lonely as always",
      price: "2.00 ETH",
      stock: "3",
      artist: "Liltotto Lamperd",
      likes: "2.7 k",
      label: "Rare",
      labelColor: "bg-nft-accents-dark-purple",
    },
    {
      title: "GreenForce",
      price: "2.00 ETH",
      stock: "3",
      artist: "Wolfgang Slashhaut",
      likes: "3.5 k",
      label: "Featured",
      labelColor: "bg-nft-accents-dark-pink",
    },
    {
      title: "Viva Skull Revolution",
      price: "2.00 ETH",
      stock: "3",
      artist: "Nina de Lormeau",
      likes: "1.9 k",
      label: "Both",
      labelColor: "bg-nft-accents-dark-pink",
    },
    {
      title: "The Eye",
      price: "2.00 ETH",
      stock: "3",
      artist: "Max Aarons",
      likes: "4.2 k",
      label: "Rare",
      labelColor: "bg-nft-accents-dark-purple",
    },
  ];

  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px]">
        <h2 className="font-monument text-3xl lg:text-[40px] leading-[120%] text-center mb-8">
          <span className="text-white">OUR ARTWORK </span>
          <span className="gradient-text">GALLERY</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {artworks.map((art, i) => (
            <div key={i} className="border-2 border-nft-neutral-80 bg-nft-bg1 hover:border-nft-primary transition-colors group">
              {/* Image */}
              <div className="relative h-[304px] bg-gradient-to-br from-orange-400 via-purple-500 to-pink-400">
                <div className="absolute inset-0 flex items-center justify-center opacity-50">
                  <p className="text-white text-lg">[Art {i + 1}]</p>
                </div>
                {/* Label */}
                <div className={`absolute top-4 left-4 px-2 py-1 ${art.labelColor} flex items-center gap-1`}>
                  <span className="text-nft-accents-light-purple text-sm font-medium">
                    {art.label}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col gap-2">
                <h3 className="text-white font-medium text-xl">{art.title}</h3>
                
                <div className="flex items-center justify-between">
                  <p className="text-nft-accents-light-yellow text-base">{art.price}</p>
                  <p className="text-nft-neutral-20 text-base">in stock : {art.stock}</p>
                </div>

                <div className="h-px bg-nft-neutral-80 my-1" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-400" />
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-nft-bg1 bg-nft-primary-dark">
                        <CheckCircle2 className="w-full h-full text-white" />
                      </div>
                    </div>
                    <p className="text-nft-neutral-10 text-sm">{art.artist}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-nft-accents-light-pink" />
                    <span className="text-nft-neutral-10 text-sm font-medium">{art.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More */}
        <div className="flex justify-center mt-8">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full ${
                  dot === 0 ? "bg-nft-primary" : "bg-nft-neutral-80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
