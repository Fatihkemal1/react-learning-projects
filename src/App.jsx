import { useState } from 'react'
import './App.css'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { products } from './data/products'

/**
 * App Bileşeni
 * 
 * Bu bileşen uygulamanın ana konteyneridir (Container Component).
 * React Hooks (useState) kullanarak uygulamanın genel durumunu (state) yönetir.
 * 
 * Yönetilen Durumlar (States):
 * - cartItems: Sepetteki ürünlerin listesi ve miktarları.
 * - favorites: Favoriye eklenen ürünlerin ID listesi.
 * - searchTerm: Ürün arama kutusundaki metin.
 * - showFavorites: Sadece favori ürünlerin gösterilip gösterilmeyeceğini belirleyen flag.
 */
function App() {
  // State tanımlamaları
  const [cartItems, setCartItems] = useState([])
  const [favorites, setFavorites] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [showFavorites, setShowFavorites] = useState(false)

  /**
   * Sepete ürün ekleme fonksiyonu.
   * 
   * Eğer ürün zaten sepette varsa miktarını (quantity) artırır.
   * Eğer ürün sepette yoksa, miktarını 1 olarak ayarlayıp sepete ekler.
   * 
   * @param {Object} product - Eklenecek ürün objesi
   */
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        // Ürün varsa, immutable update pattern kullanarak miktarını güncelle
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      // Ürün yoksa listeye yeni eleman olarak ekle
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }

  /**
   * Sepetten ürün çıkarma fonksiyonu (Miktar azaltma).
   * 
   * Ürünün miktarını 1 azaltır.
   * Eğer miktar 0'a düşerse ürünü listeden tamamen kaldırır.
   * 
   * @param {number} productId - İşlem yapılacak ürünün ID'si
   */
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === productId) {
           return { ...item, quantity: item.quantity - 1 }
        }
        return item
      }).filter(item => item.quantity > 0) // Miktarı 0 olanları filtrele
    })
  }

  /**
   * Sepetten ürünü tamamen kaldırma fonksiyonu.
   * 
   * Miktarına bakmaksızın ürünü sepet listesinden siler.
   * 
   * @param {number} productId - Silinecek ürünün ID'si
   */
  const removeAllFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  /**
   * Sepeti tamamen boşaltma fonksiyonu.
   */
  const clearCart = () => {
    setCartItems([])
  }

  /**
   * Favori durumunu değiştirme fonksiyonu (Toggle).
   * 
   * Ürün favorilerdeyse çıkarır, değilse ekler.
   * 
   * @param {number} productId - İşlem yapılacak ürünün ID'si
   */
  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    )
  }

  // Arama filtresi: Ürün ismine göre (case-insensitive) filtreleme yapar
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Görüntülenecek ürünlerin belirlenmesi: 
  // showFavorites true ise filtrelenmiş listeden sadece favorileri seçer
  const displayedProducts = showFavorites 
    ? filteredProducts.filter(product => favorites.includes(product.id))
    : filteredProducts

  return (
    <div className="app">
      {/* Üst Kısım (Header): Başlık, Arama ve Favori Filtresi */}
      <header className="app-header">
        <h1>Herşeyburada</h1>
        <div className="header-controls">
          <input 
            type="text" 
            placeholder="Ürün ara..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // Kontrollü input (Controlled Component)
            className="search-input"
          />
          <button 
            className={`favorite-toggle ${showFavorites ? 'active' : ''}`}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            {showFavorites ? 'Tüm Ürünleri Göster' : `Favorilerim (${favorites.length})`}
          </button>
        </div>
      </header>
      
      {/* Ana İçerik Alanı: Ürün Listesi ve Sepet */}
      <div className="shop-container">
        <main className="product-section">
          {showFavorites && <h2>Favorilerim</h2>}
          {displayedProducts.length > 0 ? (
            // Props Drilling: Fonksiyonları ve verileri alt bileşenlere iletiyoruz
            <ProductList 
              products={displayedProducts} 
              addToCart={addToCart} 
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ) : (
            // Koşullu Render (Conditional Rendering): Ürün yoksa mesaj göster
            <p className="no-products">
              {showFavorites ? "Henüz favori ürününüz yok." : "Ürün bulunamadı."}
            </p>
          )}
        </main>
        <aside className="cart-section">
          <Cart 
            cartItems={cartItems} 
            removeFromCart={removeFromCart} 
            removeAllFromCart={removeAllFromCart}
            clearCart={clearCart}
          />
        </aside>
      </div>
    </div>
  )
}

export default App
