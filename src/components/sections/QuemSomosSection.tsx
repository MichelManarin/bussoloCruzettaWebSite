import Image from "next/image";
import { QUEM_SOMOS } from "@/lib";

import charleneImage from "@/assets/Charlene.jpeg";
import marcosImage from "@/assets/Marcos.jpeg";

function ProfileBlock({
  name,
  paragraphs,
  imageSrc,
  imageAlt,
  imageLeft,
}: {
  name: string;
  paragraphs: readonly string[];
  imageSrc: string | import("next/image").StaticImageData;
  imageAlt: string;
  imageLeft: boolean;
}) {
  return (
    <section className="border-y border-black/[0.06] bg-white py-16 md:py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 md:flex-row md:items-stretch md:gap-14 md:px-10">
        <div
          className={`relative h-[320px] w-full shrink-0 overflow-hidden rounded-2xl bg-neutral-100 md:h-auto md:min-h-0 md:w-[min(420px,38%)] md:min-w-[300px] ${
            imageLeft ? "md:order-1" : "md:order-2"
          }`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 420px"
          />
        </div>
        <div className={`min-w-0 flex-1 ${imageLeft ? "md:order-2" : "md:order-1"}`}>
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-[var(--gold-strong)] md:text-3xl">
            {name}
          </h2>
          <div className="space-y-5 text-neutral-700">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuemSomosSection() {
  return (
    <>
      {/* Dra. Charlene – foto à esquerda, texto à direita */}
      <ProfileBlock
        name={QUEM_SOMOS.charlene.name}
        paragraphs={QUEM_SOMOS.charlene.paragraphs}
        imageSrc={charleneImage}
        imageAlt="Dra. Charlene Cruzetta"
        imageLeft={true}
      />

      {/* Dr. Marcos – foto à direita, texto à esquerda */}
      <ProfileBlock
        name={QUEM_SOMOS.marcos.name}
        paragraphs={QUEM_SOMOS.marcos.paragraphs}
        imageSrc={marcosImage}
        imageAlt="Dr. Marcos Antônio Durante Bussolo"
        imageLeft={false}
      />
    </>
  );
}
