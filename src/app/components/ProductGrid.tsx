'use client';
import { useState } from 'react';
// Ruta corregida para entrar a la carpeta data
import productosData from "../../data/productos.json"; 
import ProductCard from './ProductCard'; 
import { Producto } from '@/types';

export default function ProductGrid() { 
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  // Cast de los datos 
  const productos = productosData as Producto[];

  // Lista de categorías únicas para generar los botones automáticamente
  const categorias = ['Todos', ...new Set(productos.map(p => p.categoria || 'Otros'))];

  // Lógica de filtrado combinada (Buscador + Categoría)
  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre?.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaSeleccionada === 'Todos' || producto.categoria === categoriaSeleccionada;
    return coincideNombre && coincideCategoria;
  });

  return ( 
    <div className="container mx-auto p-4"> 
      {/* Buscador */} 
      <div className="mb-6 flex justify-center"> 
        <input 
          type="text" 
          placeholder="🔍 Buscar en Smart Props..." 
          className="w-full max-w-md p-3 border-2 border-blue-600 rounded-full text-black outline-none focus:ring-2 focus:ring-blue-300 transition-all" 
          onChange={(e) => setBusqueda(e.target.value)} 
        /> 
      </div>

      {/* Filtros por Categoría */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoriaSeleccionada(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              categoriaSeleccionada === cat
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de productos */} 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> 
        {productosFiltrados.map((producto) => ( 
          <ProductCard key={producto.id} producto={producto} /> 
        ))} 
      </div>

      {/* Mensaje de no resultados */} 
      {productosFiltrados.length === 0 && ( 
        <div className="text-center mt-10"> 
          <p className="text-xl text-gray-500">No hay resultados, mi hermano. 🛠️</p> 
          <p className="text-sm text-gray-400">Intenta con otra palabra o categoría.</p> 
          <div className="mt-4">
            <button 
              onClick={() => { setBusqueda(''); setCategoriaSeleccionada('Todos'); }}
              className="text-blue-600 underline font-medium"
            >
              Limpiar filtros
            </button>
          </div>
        </div> 
      )} 
    </div> 
  ); 
}