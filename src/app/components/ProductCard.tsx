"use client";

import { Producto } from '@/types';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ producto }: { producto: Producto }) {
  const { addToCart } = useCart();

  const formatPrecio = (valor: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(valor);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full p-4">
      <div className="w-full h-40 bg-gray-100 flex items-center justify-center rounded-lg mb-4 overflow-hidden">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="w-full h-full object-contain"
        />
      </div>
      <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{producto.nombre}</h3>
      <p className="text-gray-500 text-sm mt-2 line-clamp-2 flex-grow">{producto.descripcion}</p>
      <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
        <span className="text-xl font-extrabold text-gray-900">{formatPrecio(producto.precio)}</span>
        <button
          onClick={() => addToCart(producto)}
          className="bg-black text-white text-xs font-bold py-2 px-3 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Agregar
        </button>
      </div>
    </div>
  );
}