import ProductGrid from './components/ProductGrid';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Catálogo Smart Props
        </h1>
        
        {/* Aquí es donde ocurre la magia */}
        <ProductGrid />
      </div>
    </main>
  );
}