import React from 'react';
import ProductItem from './ProductItem';

/**
 * ProductList Bileşeni
 * 
 * Bu bileşen, ürün listesini render etmekten sorumludur.
 * Gelen ürün dizisini (array) map fonksiyonu ile döner ve her bir ürün için
 * bir ProductItem bileşeni oluşturur.
 * 
 * Props:
 * - products: Görüntülenecek ürünlerin listesi
 * - addToCart: Sepete ekleme fonksiyonu
 * - favorites: Favori ürünlerin ID listesi (ProductItem'a iletmek için)
 * - toggleFavorite: Favori değiştirme fonksiyonu (ProductItem'a iletmek için)
 */
const ProductList = ({ products, addToCart, favorites, toggleFavorite }) => {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductItem 
          key={product.id} // React listeleri için benzersiz key prop'u zorunludur
          product={product} 
          addToCart={addToCart} 
          isFavorite={favorites.includes(product.id)} // Ürünün favori olup olmadığını kontrol et
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default ProductList;
