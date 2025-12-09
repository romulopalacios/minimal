import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export const Hero: React.FC = () => {
  return (
    <section className="relative flex h-[90vh] w-full items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2000&auto=format&fit=crop"
          alt="Interior minimalista"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl space-y-6 px-6 text-center text-white">
        <span className="inline-block rounded-full border border-white/30 px-3 py-1 text-xs font-medium uppercase tracking-widest backdrop-blur-sm">
          Nueva Colección 2025
        </span>
        <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Diseño que respira. <br />
          <span className="font-light text-white/90">Espacios que inspiran.</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg font-light text-white/80 md:text-xl">
          Mobiliario minimalista creado para la vida moderna. Funcionalidad sin sacrificar la
          belleza.
        </p>
        <div className="pt-4">
          <a
            href="#catalogo"
            className="active:scale-95 inline-flex transform items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-neutral-200"
          >
            Explorar Catálogo <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
