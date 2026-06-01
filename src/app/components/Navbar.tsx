"use client"; // 👈 Sigue siendo clave para los clics

import Link from 'next/link';
import { useCart } from '@/context/CartContext'; // 1. Importamos el cerebro del carrito
import CartDrawer from './CartDrawer'; // 2. Importamos el componente visual
import { useState } from 'react';

const Navbar = () => {
  const { cart } = useCart(); // Traemos los productos del carrito para el contador
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // Estado local para abrir/cerrar

  // Calculamos el total de productos para la burbuja roja
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tighter">
                SMART<span className="text-gray-900">PROPS</span>
              </Link>
            </div>

            {/* Menú Desktop */}
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Inicio
              </Link>
              <Link href="/productos" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Productos
              </Link>
            </div>

            {/* Iconos */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-blue-600 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* 🛒 Botón del Carrito Actualizado */}
              <button 
                onClick={() => setIsDrawerOpen(true)} // 3. Al dar clic, abrimos el lateral
                className="p-2 text-gray-500 hover:text-blue-600 relative transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                
                {/* Burbuja con número real */}
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 4. El componente del Carrito Lateral */}
      <CartDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
};

export default Navbar;