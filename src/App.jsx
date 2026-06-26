import { useState } from 'react';

export default function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  const openLightbox = (imgSrc) => {
    setCurrentImage(imgSrc);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage('');
  };

  const googleMapsUrl = "https://maps.google.com/?q=Lanmadaw+Iron+Market,Yangon";

  const heroImage = "../public/images/hero/hero.jpg";
  const shopPhotos = [
    '../public/images/shop/shop1.jpg',
    '../public/images/shop/shop2.jpg',
    '../public/images/shop/shop3.jpg',
    '../public/images/shop/shop4.jpg',
    '../public/images/shop/shop5.jpg',
    '../public/images/shop/shop6.jpg',
  ]
  const productPhotos = [
    '../public/images/products/product1.jpg',
    '../public/images/products/product2.jpg',
    '../public/images/products/product3.jpg',
    '../public/images/products/product4.jpg',
    '../public/images/products/product5.jpg',
  ];

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-gray-50 selection:bg-emerald-200">
      
      {/* 1. Hero Section */}
      <header className="relative bg-white shadow-sm pb-12 animate-[fadeIn_1s_ease-in-out]">
        <div className="max-w-5xl px-4 pt-12 pb-8 mx-auto text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-emerald-800">
            ဦးသိန်းတန် ပရဆေးဆိုင်
          </h1>
          <p className="max-w-2xl mx-auto mb-8 text-xl leading-relaxed text-gray-600 sm:text-2xl">
            ဆေးဝါးနှင့် ကျန်းမာရေးဆိုင်ရာ ပစ္စည်းများ ရရှိနိုင်ပါသည်။
          </p>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 text-lg font-medium text-white transition-colors duration-200 shadow-md bg-emerald-600 hover:bg-emerald-700 sm:text-xl rounded-xl touch-manipulation"
          >
            Google Maps တွင် ကြည့်ရန်
          </a>
        </div>
        
        <div className="max-w-6xl px-4 mx-auto mt-6 sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-gray-200 border border-gray-100 shadow-lg rounded-2xl">
            <img 
              src={heroImage} 
              alt="ဦးသိန်းတန် ပရဆေးဆိုင် မျက်နှာစာ" 
              className="w-full h-[400px] sm:h-[500px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </header>

      {/* 2. About Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-3xl px-4 mx-auto text-center sm:px-6 lg:px-8">
          <p className="text-2xl font-medium leading-relaxed text-gray-800 sm:text-3xl">
            "ဦးသိန်းတန် ပရဆေးဆိုင်တွင် နေ့စဉ်အသုံးပြု ဆေးဝါးများနှင့် ကျန်းမာရေးဆိုင်ရာ ပစ္စည်းများကို ရရှိနိုင်ပါသည်။"
          </p>
        </div>
      </section>

      {/* 3. Photo Gallery Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-center text-gray-800">ဆိုင်မြင်ကွင်းများ</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {shopPhotos.map((photo, index) => (
              <div 
                key={index} 
                className="overflow-hidden transition-shadow duration-300 shadow-sm cursor-pointer rounded-xl hover:shadow-md"
                onClick={() => openLightbox(photo)}
              >
                <img 
                  src={photo} 
                  alt={`ဆိုင်မြင်ကွင်း ${index + 1}`} 
                  className="object-cover w-full h-64 transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-center text-gray-800">ရရှိနိုင်သော ပစ္စည်းများ</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 sm:gap-6">
            {productPhotos.map((photo, index) => (
              <div key={index} className="p-2 bg-white border border-gray-100 shadow-sm rounded-xl">
                <img 
                  src={photo} 
                  alt={`ပစ္စည်း ${index + 1}`} 
                  className="object-cover w-full h-48 rounded-lg sm:h-56"
                  loading="lazy"
                  onClick={() => openLightbox(photo)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl px-4 mx-auto text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-gray-800">ဆက်သွယ်ရန် နှင့် လိပ်စာ</h2>
          <div className="p-8 mb-8 border shadow-sm bg-emerald-50 border-emerald-100 rounded-2xl">
            <p className="mb-2 text-xl font-medium leading-relaxed text-gray-800 sm:text-2xl">
              ဆိုင်အမှတ် (၁၄၅/၁၄၆) ပထမထပ်၊
            </p>
            <p className="text-xl font-medium leading-relaxed text-gray-800 sm:text-2xl">
              လမ်းမတော် သံဈေး။
            </p>
          </div>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full px-10 py-5 text-lg font-medium text-white transition-colors duration-200 shadow-md bg-emerald-600 hover:bg-emerald-700 sm:text-xl rounded-xl touch-manipulation sm:w-auto"
          >
            Google Maps တွင် ကြည့်ရန်
          </a>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="py-8 text-center bg-gray-900">
        <div className="max-w-4xl px-4 mx-auto">
          <p className="text-lg text-gray-300">
            © {new Date().getFullYear()} ဦးသိန်းတန် ပရဆေးဆိုင်
          </p>
          <p className="mt-2 text-gray-500">All rights reserved.</p>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black bg-opacity-90"
          onClick={closeLightbox}
        >
          <button 
            className="absolute p-4 text-4xl text-white top-6 right-6 hover:text-gray-300 touch-manipulation"
            onClick={closeLightbox}
            aria-label="ပိတ်ရန်"
          >
            &times;
          </button>
          <img 
            src={currentImage} 
            alt="အကြီးကြည့်ရန်" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-[fadeIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* Basic Inline Styles for simple Fade-in animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
