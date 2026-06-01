'use client';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  const handleCheckout = () => {
    const phone = "573148260926";
    if (cart.length === 0) {
      alert("El carrito está vacío, bro. Agrega algo antes de pedir.");
      return;
    }
    let message = "*¡Hola Smart Props!* 📱\n";
    message += "He armado un pedido desde la página web:\n\n";
    cart.forEach((item) => {
      message += `▪️ ${item.quantity}x ${item.nombre} - $${(item.precio * item.quantity).toLocaleString()}\n`;
    });
    message += `\n*Total a pagar: $${totalPrice.toLocaleString()}* 💰\n`;
    message += "\n¿Tienen disponibilidad de estos productos?";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-xl flex flex-col p-6">
        <div className="flex justify-between items-center border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">Tu Carrito</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto mt-4 space-y-4">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">El carrito está vacío, bro. ¡Agrega algo!</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border-b pb-4">
                <div className="relative w-20 h-20 flex-shrink-0">
                  <Image src={item.imagen} alt={item.nombre} fill className="object-contain rounded-md" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{item.nombre}</h3>
                  <p className="text-sm text-green-600 font-medium">${item.precio.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    >-</button>
                    <span className="font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    >+</button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:underline text-sm">Eliminar</button>
              </div>
            ))
          )}
        </div>

        <div className="border-t pt-6 mt-4">
          <div className="flex justify-between text-xl font-bold mb-4">
            <span>Total:</span>
            <span>${totalPrice.toLocaleString()}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors disabled:bg-gray-300"
          >
            Finalizar Pedido por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}