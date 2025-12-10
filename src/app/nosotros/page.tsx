import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Heart, Leaf, Award, Users, MapPin, Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nosotros - Minimal',
  description: 'Conoce la historia, valores y equipo detrás de Minimal',
};

export default function NosotrosPage() {
  const values = [
    {
      icon: <Heart className="text-white" size={32} />,
      title: 'Pasión por el Diseño',
      description: 'Cada pieza es cuidadosamente seleccionada y diseñada con atención al detalle.',
    },
    {
      icon: <Leaf className="text-white" size={32} />,
      title: 'Sostenibilidad',
      description: 'Comprometidos con materiales ecológicos y procesos de producción responsables.',
    },
    {
      icon: <Award className="text-white" size={32} />,
      title: 'Calidad Premium',
      description: 'Trabajamos solo con los mejores artesanos y materiales de primera calidad.',
    },
    {
      icon: <Users className="text-white" size={32} />,
      title: 'Servicio Personalizado',
      description: 'Acompañamos a cada cliente en su proceso de crear el espacio perfecto.',
    },
  ];

  const team = [
    {
      name: 'Ana Martínez',
      role: 'Fundadora & Directora Creativa',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop',
    },
    {
      name: 'Carlos Ruiz',
      role: 'Director de Operaciones',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop',
    },
    {
      name: 'Laura García',
      role: 'Diseñadora de Interiores',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop',
    },
    {
      name: 'Miguel Torres',
      role: 'Gerente de Producto',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&auto=format&fit=crop',
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-neutral-50 pt-24 dark:bg-neutral-900">
        <div className="container mx-auto px-6 py-12">
          {/* Breadcrumbs */}
          <Breadcrumbs items={[{ label: 'Nosotros' }]} />

          {/* Hero Section */}
          <div className="mb-20 mt-6 text-center">
            <h1 className="mb-6 text-5xl font-bold text-neutral-900 dark:text-white md:text-6xl">
              Sobre Nosotros
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-neutral-600 dark:text-neutral-400">
              Creando espacios que inspiran desde 2015. Somos un equipo apasionado por el diseño
              minimalista y la calidad excepcional.
            </p>
          </div>

          {/* Story Section */}
          <div className="mb-20 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative h-[400px] overflow-hidden rounded-2xl lg:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop"
                alt="Nuestra historia"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-4xl font-bold text-neutral-900 dark:text-white">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-lg text-neutral-600 dark:text-neutral-400">
                <p>
                  Minimal nació de la visión de crear espacios que reflejen la esencia de la vida
                  moderna: simplicidad, funcionalidad y belleza atemporal.
                </p>
                <p>
                  Desde nuestros inicios en 2015, hemos trabajado con los mejores artesanos y
                  diseñadores para ofrecer muebles que no solo son hermosos, sino que también
                  mejoran la calidad de vida de nuestros clientes.
                </p>
                <p>
                  Cada pieza en nuestra colección es seleccionada con cuidado, pensando en la
                  durabilidad, el diseño y el impacto ambiental. Creemos que el mobiliario debe
                  ser una inversión a largo plazo, tanto para tu hogar como para el planeta.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="mb-12 text-center text-4xl font-bold text-neutral-900 dark:text-white">
              Nuestros Valores
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-8 text-center shadow-sm transition-all hover:shadow-md dark:bg-neutral-800"
                >
                  <div className="mb-4 inline-flex rounded-full bg-neutral-900 p-4 dark:bg-white dark:text-neutral-900">
                    {value.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-neutral-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-20">
            <h2 className="mb-12 text-center text-4xl font-bold text-neutral-900 dark:text-white">
              Nuestro Equipo
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md dark:bg-neutral-800"
                >
                  <div className="relative h-[300px] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="rounded-2xl bg-neutral-900 p-12 dark:bg-neutral-800">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-center text-4xl font-bold text-white">
                ¿Tienes alguna pregunta?
              </h2>
              <div className="grid gap-8 md:grid-cols-3">
                <div className="text-center">
                  <div className="mb-4 inline-flex rounded-full bg-white p-4 text-neutral-900">
                    <MapPin size={32} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">Visítanos</h3>
                  <p className="text-neutral-300">
                    Av. Principal 123
                    <br />
                    Madrid, España
                  </p>
                </div>
                <div className="text-center">
                  <div className="mb-4 inline-flex rounded-full bg-white p-4 text-neutral-900">
                    <Mail size={32} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">Escríbenos</h3>
                  <a
                    href="mailto:info@minimal.com"
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    info@minimal.com
                  </a>
                </div>
                <div className="text-center">
                  <div className="mb-4 inline-flex rounded-full bg-white p-4 text-neutral-900">
                    <Phone size={32} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">Llámanos</h3>
                  <a
                    href="tel:+34912345678"
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    +34 912 345 678
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
