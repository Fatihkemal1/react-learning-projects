import React, { useState } from 'react';

/**
 * Cart Bileşeni
 * 
 * Sepet içeriğini, toplam tutarı ve sepet işlemlerini yöneten bileşendir.
 * Ayrıca basit bir ödeme simülasyonu (checkout) içerir.
 * 
 * Props:
 * - cartItems: Sepetteki ürünlerin listesi
 * - removeFromCart: Ürün miktarını azaltma fonksiyonu
 * - removeAllFromCart: Ürünü tamamen kaldırma fonksiyonu
 * - clearCart: Sepeti tamamen boşaltma fonksiyonu
 */
const Cart = ({ cartItems, removeFromCart, removeAllFromCart, clearCart }) => {
  // Local State: Ödeme ekranının gösterilip gösterilmeyeceğini kontrol eder
  const [isCheckout, setIsCheckout] = useState(false);
  
  // Toplam Tutar Hesaplama: reduce fonksiyonu ile tüm ürünlerin (fiyat * miktar) toplamını alır
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Ödeme ekranı durumu (Conditional Rendering)
  if (isCheckout) {
    return (
      <div className="cart">
        <h2>Sepet</h2>
        <div className="checkout-message">
          <h3>Work in Progress 🚧</h3>
          <p>Ödeme sistemi yapım aşamasındadır.</p>
          <button onClick={() => setIsCheckout(false)} className="back-button">Geri Dön</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      {/* Sepet Başlığı ve Temizleme Butonu */}
      <div className="cart-header">
        <h2>Sepetim</h2>
        {cartItems.length > 0 && (
          <button onClick={clearCart} className="clear-cart-button">
            Sepeti Boşalt 🗑️
          </button>
        )}
      </div>

      {/* Sepet İçeriği */}
      {cartItems.length === 0 ? (
        <p>Sepetiniz boş.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <div className="cart-item-info">
                  <span>{item.name}</span>
                  <span className="cart-item-price">
                    {item.price} ₺ {item.quantity > 1 && `x${item.quantity}`}
                  </span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => removeFromCart(item.id)} className="small-button" title="Azalt">-</button>
                  <button onClick={() => removeAllFromCart(item.id)} className="remove-all-button" title="Hepsini Kaldır">×</button>
                </div>
              </li>
            ))}
          </ul>
          <h3>Toplam: {total} ₺</h3>
          <button onClick={() => setIsCheckout(true)} className="checkout-button">Alımı Tamamla</button>
        </>
      )}
    </div>
  );
};

export default Cart;
