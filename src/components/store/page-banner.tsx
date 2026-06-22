import Image from "next/image";

interface PageBannerProps {
  label: string;
  title: string;
  description?: string;
  image?: string;
}

export function PageBanner({ label, title, description, image }: PageBannerProps) {
  return (
    <div className="relative overflow-hidden bg-secondary py-16 text-white sm:py-20">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/70" />
        </>
      )}
      {!image && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,92,38,0.15),transparent_60%)]" />
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          {label}
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base text-white/75 sm:text-lg">{description}</p>
        )}
      </div>
    </div>
  );
}
