export function CTASection() {
  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] pb-12 lg:pb-[88px]">
        <div className="relative h-[292px] bg-gradient-to-r from-cyan-900 via-teal-800 to-green-900 flex items-center justify-center overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(1,197,186,0.3),transparent_50%)]" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-4">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="text-white font-bold text-base uppercase tracking-wide">
                  ARE YOU A DIGITAL CREATOR?
                </p>
                <h2 className="font-monument text-3xl lg:text-[40px] leading-[120%] text-white">
                  Earn free crypto with Neftly
                </h2>
              </div>
              <button className="mx-auto py-2 px-8 bg-white text-nft-bg1 font-semibold text-base hover:bg-opacity-90 transition-opacity">
                Become creator
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
