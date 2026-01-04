export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M13.7998 0H23.9998V16.2L13.7998 10.2V0Z" fill="#1CAAA2" />
        <path
          d="M13.7998 24L-0.000167847 24L-0.000167847 3.60004L13.7998 11.1556L13.7998 24Z"
          fill="#C379F6"
        />
        <path d="M12 24H24V12L5.99999 0H0V5.99999L12 24Z" fill="#01C5BA" />
      </svg>
      <span className="text-nft-neutral-90 font-monument text-[22px] leading-[120%]">
        Netfly
      </span>
    </div>
  );
}
