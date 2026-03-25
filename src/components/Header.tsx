import Image from "next/image";

export default function Header() {
  return (
    <header>
      {/* Mobile: contained header, site bg, centered logo, no SVG */}
      <div className="lg:hidden py-4 px-4 flex justify-center" style={{ backgroundColor: "#faf4f8" }}>
        <Image
          src="/images/logo.webp"
          alt="Meadow Bay Villages"
          width={120}
          height={60}
          priority
        />
      </div>
      {/* Desktop: full-width meadow bg with SVG behind logo */}
      <div className="hidden lg:block bg-meadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center">
          <div className="relative flex items-center justify-center">
            <svg
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              width="239.504"
              height="214.165"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 239.504 214.165"
            >
              <path
                d="M204.988,58.834c42.949,121.145-113.745,224.1-194.469,105.631C-47.714,79,152.437-89.4,204.988,58.834"
                transform="matrix(.545 .839 -.839 .545 149.874 -47.001)"
                fill="#fff"
              />
            </svg>
            <Image
              src="/images/logo.webp"
              alt="Meadow Bay Villages"
              width={120}
              height={60}
              className="relative z-10"
              priority
            />
          </div>
        </div>
      </div>
    </header>
  );
}
