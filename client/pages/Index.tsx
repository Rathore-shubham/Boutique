import { Heart, Instagram, MessageCircle, Phone, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export default function Index() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const newArrivals = [
    {
      id: 1,
      name: "Floral Midi Dress",
      price: "$129",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop&crop=center",
    },
    {
      id: 2,
      name: "Silk Blouse",
      price: "$89",
      image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=600&fit=crop&crop=center",
    },
    {
      id: 3,
      name: "Elegant Blazer",
      price: "$199",
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop&crop=center",
    },
    {
      id: 4,
      name: "Cashmere Scarf",
      price: "$79",
      image:
        "https://images.unsplash.com/photo-1582718471137-c3967ffb1c42?w=400&h=600&fit=crop&crop=center",
    },
    {
      id: 5,
      name: "Pleated Skirt",
      price: "$109",
      image:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop&crop=center",
    },
    {
      id: 6,
      name: "Leather Handbag",
      price: "$249",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=600&fit=crop&crop=center",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center')`,
        }}
      >
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <h1
            className={`text-5xl md:text-7xl font-serif mb-6 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Elegance Redefined
          </h1>
          <p
            className={`text-xl md:text-2xl mb-8 font-light transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Trendy collections for every occasion
          </p>
          <button
            onClick={() => scrollToSection("gallery")}
            className={`bg-boutique-pink text-white px-8 py-4 text-lg font-medium rounded-full transition-all duration-500 delay-600 hover:bg-boutique-pink/90 hover:scale-105 transform ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            View Collection
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-boutique-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl md:text-5xl font-serif text-boutique-charcoal mb-6">
                About Belle Boutique
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Founded with a passion for timeless elegance and contemporary
                style, Belle Boutique curates the finest women's fashion for the
                modern woman. Our carefully selected pieces blend sophistication
                with comfort, ensuring you look and feel your absolute best.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                From casual weekdays to special occasions, we believe every
                woman deserves to feel beautiful and confident in what she
                wears. Our mission is to provide high-quality, stylish clothing
                that celebrates femininity and empowers self-expression.
              </p>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=800&fit=crop&crop=center"
                alt="Belle Boutique Interior"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-boutique-charcoal mb-4">
              New Arrivals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our latest collection of carefully curated pieces that
              blend timeless elegance with contemporary style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map((item, index) => (
              <div
                key={item.id}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Heart className="text-white w-8 h-8" />
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="font-medium text-lg text-boutique-charcoal">
                    {item.name}
                  </h3>
                  <p className="text-boutique-pink font-semibold text-xl">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Order Section */}
      <section className="py-16 px-4 bg-boutique-pink-light">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl text-boutique-charcoal mb-6">
            Love something? Tap to order on WhatsApp
          </p>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:bg-green-600 hover:scale-105 transform"
          >
            <MessageCircle className="w-6 h-6" />
            Order via WhatsApp
          </a>
        </div>
      </section>

      {/* Contact & Instagram Section */}
      <section id="contact" className="py-20 px-4 bg-boutique-beige-light">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-serif text-boutique-charcoal mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6 text-boutique-pink" />
                  <div>
                    <p className="font-medium text-boutique-charcoal">
                      Visit Our Boutique
                    </p>
                    <p className="text-gray-700">
                      123 Fashion Street, Style District, NY 10001
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-boutique-pink" />
                  <div>
                    <p className="font-medium text-boutique-charcoal">
                      Call Us
                    </p>
                    <p className="text-gray-700">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Instagram className="w-6 h-6 text-boutique-pink" />
                  <div>
                    <p className="font-medium text-boutique-charcoal">
                      Follow Us
                    </p>
                    <a
                      href="https://instagram.com/belleboutique"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-boutique-pink hover:underline"
                    >
                      @belleboutique
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-boutique-charcoal mb-6">
                Follow Our Style
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop&crop=center"
                  alt="Instagram post 1"
                  className="rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1583846499441-e4f6fe8cf8c4?w=300&h=300&fit=crop&crop=center"
                  alt="Instagram post 2"
                  className="rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&h=300&fit=crop&crop=center"
                  alt="Instagram post 3"
                  className="rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=300&fit=crop&crop=center"
                  alt="Instagram post 4"
                  className="rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-boutique-charcoal text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-serif mb-4">Belle Boutique</h3>
          <p className="text-gray-300 mb-4">
            Elegance redefined for the modern woman
          </p>
          <p className="text-sm text-gray-400">
            © 2024 Belle Boutique. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
