import { Upload, Edit, Globe, ChevronDown } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Upload your best and unique work",
      description:
        "Start upload your work by creating an account and connect  the crypto wallet.",
    },
    {
      icon: Edit,
      title: "Fill out product info & price",
      description:
        "Fill out the required info and set for pricing and buying option",
    },
    {
      icon: Globe,
      title: "Voila!, your product is on the radar",
      description:
        "Let we work on your products,  just monitor the traffic on the dashboard and waiting for the income, then relax",
    },
  ];

  return (
    <section className="bg-nft-bg1 border-b border-nft-neutral-80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12 lg:py-[88px]">
        {/* Title */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <h2 className="font-monument text-2xl sm:text-3xl lg:text-[40px] leading-[120%] text-nft-neutral-90">
            HOW IT WORK FOR
          </h2>
          <div className="flex items-center gap-3">
            <h2 className="font-monument text-2xl sm:text-3xl lg:text-[40px] leading-[120%] gradient-text">
              DESIGNER
            </h2>
            <div className="w-10 h-10 rounded-full bg-nft-accents-dark-green flex items-center justify-center">
              <ChevronDown className="w-5 h-5 text-nft-primary" />
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-10">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-2 text-center">
                {/* Icon with arc */}
                <div className="relative mb-4">
                  <svg
                    width="83"
                    height="83"
                    viewBox="0 0 83 83"
                    fill="none"
                    className="absolute inset-0"
                  >
                    <path
                      d="M83 41.5C83 30.4935 78.6277 19.9378 70.8449 12.1551C63.0622 4.37231 52.5065 0 41.5 0C30.4935 0 19.9378 4.37231 12.1551 12.1551C4.37231 19.9378 0 30.4935 0 41.5H1.66C1.66 30.9338 5.85742 20.8003 13.3289 13.3289C20.8003 5.85741 30.9338 1.66 41.5 1.66C52.0662 1.66 62.1997 5.85742 69.6711 13.3289C77.1426 20.8003 81.34 30.9338 81.34 41.5H83Z"
                      fill="url(#gradient)"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="1.29%" stopColor="#016DB0" />
                        <stop offset="99.94%" stopColor="#01FFCA" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="w-[83px] h-[83px] flex items-center justify-center">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <Icon className="w-10 h-10 stroke-[url(#gradient)]" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-white font-medium text-lg lg:text-xl leading-[160%] max-w-[352px]">
                    {step.title}
                  </h3>
                  <p className="text-nft-neutral-20 text-base leading-[160%] max-w-[256px] mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button className="py-2 px-8 bg-nft-primary text-nft-bg1 font-semibold text-base hover:bg-opacity-90 transition-opacity">
            Start selling now
          </button>
        </div>
      </div>
    </section>
  );
}
