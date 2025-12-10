'use client';

import React, { useState } from 'react';
import { useToast } from '@/context/ToastContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { success, error } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      error('Por favor ingresa un email válido');
      return;
    }

    setIsSubmitting(true);
    
    // Simular envío (reemplazar con API real)
    setTimeout(() => {
      success('¡Suscripción exitosa! Revisa tu email.');
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <footer className="bg-neutral-900 py-16 text-white dark:bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 border-b border-neutral-800 pb-12 dark:border-neutral-700 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-4 text-xl font-bold tracking-tighter">MOBILIARIO.</div>
            <p className="text-sm leading-relaxed text-neutral-400">
              Elevando el estándar del diseño interior mediante la simplicidad y la honestidad
              material.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-neutral-300">
              Explorar
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Sofás
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Mesas
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Iluminación
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Accesorios
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-neutral-300">
              Compañía
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Showrooms
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-neutral-300">
              Newsletter
            </h4>
            <p className="mb-4 text-xs text-neutral-500">
              Recibe actualizaciones sobre nuevos lanzamientos.
            </p>
            <form className="flex" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                className="w-full border-none bg-neutral-800 px-4 py-2 text-sm text-white placeholder:text-neutral-500 focus:ring-1 focus:ring-white disabled:opacity-50"
                aria-label="Email para newsletter"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-white px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-neutral-200 disabled:opacity-50"
              >
                {isSubmitting ? '...' : 'OK'}
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between pt-8 text-xs text-neutral-600 md:flex-row">
          <p>&copy; {currentYear} Mobiliario Minimal. Todos los derechos reservados.</p>
          <div className="mt-4 flex space-x-4 md:mt-0">
            <a href="#" className="hover:text-neutral-400">
              Privacidad
            </a>
            <a href="#" className="hover:text-neutral-400">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
