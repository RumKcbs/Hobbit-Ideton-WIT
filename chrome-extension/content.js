// Amazon sayfasından ürün bilgilerini çeker
function getProductInfo() {
  // Ürün başlığını al
  const titleElement = document.getElementById('productTitle') || 
                     document.querySelector('h1.a-size-large');
  const title = titleElement ? titleElement.textContent.trim() : 'Bilinmeyen Ürün';
  
  // Fiyat bilgisini al
  const priceElement = document.querySelector('.a-price .a-offscreen') ||
                      document.querySelector('#price_inside_buybox') ||
                      document.querySelector('.a-price .a-offscreen');
  const price = priceElement ? priceElement.textContent.trim() : 'Fiyat bilgisi yok';
  
  // Rastgele bir karbon ayak izi skoru oluştur (gerçek uygulamada API'den alınacak)
  const randomScore = Math.floor(Math.random() * 30) + 70; // 70-100 arası rastgele skor
  const randomCO2 = (Math.random() * 2 + 1).toFixed(1); // 1.0-3.0 kg CO2 arası rastgele değer
  
  return {
    title: title,
    price: price,
    ecoScore: randomScore,
    co2Emission: randomCO2,
    timestamp: new Date().toISOString()
  };
}

// Sayfaya bilgi ekleyen fonksiyon
function displayEcoInfo(productInfo) {
  // Eğer zaten eklenmişse tekrar ekleme
  if (document.getElementById('eco-scanner-banner')) {
    return;
  }
  
  const banner = document.createElement('div');
  banner.id = 'eco-scanner-banner';
  banner.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #2ecc71, #27ae60);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    max-width: 300px;
    font-family: Arial, sans-serif;
    animation: slideIn 0.5s ease-out;
  `;
  
  banner.innerHTML = `
    <div style="font-size: 16px; font-weight: bold; margin-bottom: 8px;">
      🌱 ECO-SCANNER PUANI: ${productInfo.ecoScore}/100
    </div>
    <div style="font-size: 14px; margin-bottom: 8px;">
      Tahmini Salınım: ${productInfo.co2Emission} kg CO2
    </div>
    <div style="font-size: 12px; opacity: 0.9;">
      ${productInfo.title.substring(0, 50)}${productInfo.title.length > 50 ? '...' : ''}
    </div>
  `;
  
  // Stil ekle
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateY(100px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(banner);
  
  // 10 saniye sonra banner'ı kaldır
  setTimeout(() => {
    banner.style.animation = 'fadeOut 0.5s ease-out';
    setTimeout(() => banner.remove(), 500);
  }, 10000);
}

// Amazon sayfasındaysak çalıştır
if (window.location.hostname.includes('amazon.')) {
  const productInfo = getProductInfo();
  displayEcoInfo(productInfo);
  
  // Popup'tan mesaj geldiğinde yanıt ver
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getProductInfo') {
      sendResponse(getProductInfo());
    }
  });
}
