import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface Photo {
  src: string;
  alt: string;
}

/** Single or overlapping photo frame on a dotted backdrop, used beside introductory copy. */
export function PhotoDuo({ back, front }: { back: Photo; front?: Photo }) {
  if (!front) {
    return (
      <div className="relative mx-auto aspect-[16/10] w-full max-w-[520px]">
        <div
          aria-hidden="true"
          className="absolute -right-2 -top-2 h-[42%] w-[42%] rounded-full bg-gold-100 sm:-right-3 sm:-top-3"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-2 -left-2 h-[40%] w-[40%] bg-[radial-gradient(#5CC6D6_1.5px,transparent_1.5px)] [background-size:16px_16px] sm:-bottom-3 sm:-left-3"
        />
        <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-ink-900 shadow-soft">
          <CloudinaryImage
            src={back.src}
            alt={back.alt}
            fill
            sizes="(max-width: 640px) 100vw, 520px"
            className="object-cover object-center"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div
        aria-hidden="true"
        className="absolute right-[4%] top-[2%] h-[46%] w-[46%] rounded-full bg-gold-100"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[4%] left-[4%] h-[42%] w-[42%] bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:16px_16px]"
      />
      <div className="absolute left-0 top-0 h-[62%] w-[60%] overflow-hidden rounded-[16px] bg-ink-900 shadow-soft">
        <CloudinaryImage src={back.src} alt={back.alt} fill sizes="(max-width: 640px) 60vw, 312px" className="object-cover object-[50%_20%]" />
      </div>
      <div className="absolute bottom-0 right-0 h-[60%] w-[68%] overflow-hidden rounded-[16px] border-[6px] border-white bg-ink-900 shadow-[0_20px_50px_rgba(17,17,17,0.18)]">
        <CloudinaryImage src={front.src} alt={front.alt} fill sizes="(max-width: 640px) 68vw, 354px" className="object-cover object-[50%_25%]" />
      </div>
    </div>
  );
}
