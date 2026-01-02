import React from 'react';

/**
 * ProductItem Bileşeni
 * 
 * Tek bir ürün kartını temsil eden sunum bileşenidir (Presentational Component).
 * Ürün görseli, detayları, fiyatı ve etkileşim butonlarını içerir.
 * 
 * Props:
 * - product: Görüntülenecek ürün objesi
 * - addToCart: Sepete ekleme fonksiyonu
 * - isFavorite: Ürünün favori olup olmadığını belirten boolean değer
 * - toggleFavorite: Favori durumunu değiştiren fonksiyon
 */
const ProductItem = ({ product, addToCart, isFavorite, toggleFavorite }) => {
  return (
    <div className="product-item">
      {/* Görsel Alanı: Ürün görseli ve Favori butonu */}
      <div className="image-container">
        <img src={product.image} alt={product.name} />
        <button 
          className="favorite-btn" 
          onClick={(e) => {
            e.stopPropagation(); // Event Bubbling'i engelle (eğer kart tıklanabilir olsaydı gerekli olurdu)
            toggleFavorite(product.id);
          }}
          aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"} // Erişilebilirlik için
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      {/* Bilgi Alanı: İsim, Açıklama, Fiyat ve Sepete Ekle Butonu */}
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="description">{product.description}</p>
        <p className="price">{product.price} ₺</p>
        <button className="add-cart-btn" onClick={() => addToCart(product)}>Sepete Ekle</button>
      </div>
    </div>
  );
};

export default ProductItem;
