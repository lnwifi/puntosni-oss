import Image from 'next/image'
import Link from 'next/link'
import { Scissors, Sparkles, Clock, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-salon-blush via-white to-salon-rose">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-salon-gold" />
              <span className="font-playfair text-2xl font-bold text-salon-dark">Bella Donna</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#services" className="text-salon-dark hover:text-salon-gold transition-colors">Servicios</Link>
              <Link href="#about" className="text-salon-dark hover:text-salon-gold transition-colors">Nosotros</Link>
              <Link href="#gallery" className="text-salon-dark hover:text-salon-gold transition-colors">Galería</Link>
              <Link href="#testimonials" className="text-salon-dark hover:text-salon-gold transition-colors">Testimonios</Link>
              <Link href="#contact" className="btn-primary py-2 px-6">Reservar</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop"
            alt="Salon background"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <div className="mb-6 animate-float">
            <Sparkles className="h-16 w-16 text-salon-gold mx-auto" />
          </div>
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-salon-dark mb-6 leading-tight">
            Donde la Belleza
            <br />
            <span className="gradient-text">Encuentra su Arte</span>
          </h1>
          <p className="text-xl md:text-2xl text-salon-charcoal mb-10 max-w-3xl mx-auto font-light">
            Experimenta un cuidado capilar excepcional en un ambiente de lujo y tranquilidad. 
            Tu belleza es nuestra pasión.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#contact" className="btn-primary">
              Reservar Cita
            </Link>
            <Link href="#services" className="btn-secondary">
              Ver Servicios
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-salon-gold rounded-full flex justify-center pt-2">
            <div className="w-2 h-2 bg-salon-gold rounded-full animate-ping"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nuestros Servicios</h2>
            <p className="text-lg text-salon-charcoal max-w-2xl mx-auto">
              Descubre nuestra gama completa de servicios diseñados para realzar tu belleza natural
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Scissors,
                title: 'Corte & Estilo',
                description: 'Cortes personalizados que resaltan tus facciones y se adaptan a tu estilo de vida.',
                price: 'Desde €35'
              },
              {
                icon: Sparkles,
                title: 'Coloración Premium',
                description: 'Técnicas avanzadas de color: balayage, babylights, mechas y colores fashion.',
                price: 'Desde €65'
              },
              {
                icon: Sparkles,
                title: 'Tratamientos Capilares',
                description: 'Hidratación profunda, keratina, botox capilar y tratamientos reconstructores.',
                price: 'Desde €45'
              },
              {
                icon: Scissors,
                title: 'Peinados Especiales',
                description: 'Peinados para bodas, eventos y ocasiones especiales con acabado profesional.',
                price: 'Desde €55'
              },
              {
                icon: Clock,
                title: 'Manicure & Pedicure',
                description: 'Cuidado completo de uñas con esmaltado tradicional, gel o semipermanente.',
                price: 'Desde €25'
              },
              {
                icon: Sparkles,
                title: 'Maquillaje Profesional',
                description: 'Maquillaje para eventos, sesiones fotográficas y novias con productos premium.',
                price: 'Desde €50'
              }
            ].map((service, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-white to-salon-blush p-8 rounded-2xl shadow-lg card-hover border border-salon-rose/30"
              >
                <div className="w-16 h-16 bg-salon-gold/10 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 text-salon-gold" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-salon-dark mb-3">{service.title}</h3>
                <p className="text-salon-charcoal mb-4 leading-relaxed">{service.description}</p>
                <p className="text-salon-gold font-semibold text-lg">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-r from-salon-rose/50 to-salon-blush/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-salon-gold/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-salon-rose/40 rounded-full blur-3xl"></div>
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=1000&fit=crop"
                alt="About our salon"
                width={600}
                height={750}
                className="rounded-2xl shadow-2xl relative z-10"
              />
            </div>
            
            <div>
              <h2 className="section-title text-left">Sobre Bella Donna</h2>
              <p className="text-lg text-salon-charcoal mb-6 leading-relaxed">
                Con más de 15 años de experiencia, Bella Donna se ha consolidado como el referente 
                en cuidado capilar y belleza femenina. Nuestro equipo de estilistas expertos combina 
                técnica, creatividad y pasión para crear looks únicos.
              </p>
              <p className="text-lg text-salon-charcoal mb-8 leading-relaxed">
                Utilizamos exclusivamente productos de primera calidad y las técnicas más innovadoras 
                del sector para garantizar resultados excepcionales que superen tus expectativas.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { number: '15+', label: 'Años de Experiencia' },
                  { number: '5000+', label: 'Clientes Felices' },
                  { number: '12', label: 'Estilistas Expertos' },
                  { number: '100%', label: 'Satisfacción Garantizada' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl shadow-md">
                    <div className="text-3xl font-playfair font-bold text-salon-gold mb-2">{stat.number}</div>
                    <div className="text-sm text-salon-charcoal">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <Link href="#contact" className="btn-primary inline-block">
                Conoce al Equipo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nuestra Galería</h2>
            <p className="text-lg text-salon-charcoal max-w-2xl mx-auto">
              Explora algunos de nuestros trabajos más destacados y déjate inspirar
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1521590832169-d7fcbe210797?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1512413914633-b5043f4041ea?w=600&h=800&fit=crop',
              'https://images.unsplash.com/photo-1492106087820-71f1a45d2b88?w=600&h=800&fit=crop'
            ].map((image, index) => (
              <div 
                key={index}
                className={`relative overflow-hidden rounded-xl shadow-lg card-hover ${
                  index === 0 || index === 5 ? 'row-span-2' : ''
                }`}
              >
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  width={index === 0 || index === 5 ? 600 : 400}
                  height={index === 0 || index === 5 ? 800 : 400}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-playfair text-lg font-semibold">Look #{index + 1}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-gradient-to-br from-salon-dark to-salon-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title text-white">Lo Que Dicen Nuestras Clientes</h2>
            <p className="text-lg text-salon-rose max-w-2xl mx-auto">
              Historias reales de mujeres que confiaron en nosotros para cuidar su belleza
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'María González',
                role: 'Cliente desde 2019',
                text: 'El mejor salón donde he estado. El trato es exquisito y siempre salen con un resultado espectacular. ¡Recomendadísimo!',
                rating: 5
              },
              {
                name: 'Laura Martínez',
                role: 'Cliente desde 2020',
                text: 'Me encanta venir aquí. Las chicas son verdaderas profesionales y saben exactamente lo que necesitas. Mi cabello nunca había lucido tan sano.',
                rating: 5
              },
              {
                name: 'Carmen Rodríguez',
                role: 'Cliente desde 2018',
                text: 'Llevo años viniendo y cada vez que salgo me siento como una reina. El ambiente es relajante y los resultados son increíbles.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Sparkles key={i} className="h-5 w-5 text-salon-gold fill-salon-gold" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-salon-gold rounded-full flex items-center justify-center text-salon-dark font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-playfair font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-salon-rose">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="section-title text-left">Reserva tu Cita</h2>
              <p className="text-lg text-salon-charcoal mb-8 leading-relaxed">
                ¿Lista para transformar tu look? Contáctanos y reserva tu cita hoy mismo. 
                Estamos aquí para hacer realidad el estilo de tus sueños.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-salon-gold mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-salon-dark mb-1">Ubicación</h4>
                    <p className="text-salon-charcoal">Calle de la Belleza 123, Madrid</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-salon-gold mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-salon-dark mb-1">Teléfono</h4>
                    <p className="text-salon-charcoal">+34 912 345 678</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-salon-gold mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-salon-dark mb-1">Horario</h4>
                    <p className="text-salon-charcoal">Lun - Vie: 9:00 - 20:00</p>
                    <p className="text-salon-charcoal">Sáb: 10:00 - 14:00</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-salon-gold/10 rounded-full flex items-center justify-center hover:bg-salon-gold hover:text-white transition-all">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-salon-gold/10 rounded-full flex items-center justify-center hover:bg-salon-gold hover:text-white transition-all">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-salon-gold/10 rounded-full flex items-center justify-center hover:bg-salon-gold hover:text-white transition-all">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-salon-blush to-salon-rose p-8 rounded-2xl shadow-xl">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-salon-dark mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-salon-rose focus:border-salon-gold focus:ring-2 focus:ring-salon-gold/20 outline-none transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-salon-dark mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-salon-rose focus:border-salon-gold focus:ring-2 focus:ring-salon-gold/20 outline-none transition-all"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-salon-dark mb-2">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-lg border border-salon-rose focus:border-salon-gold focus:ring-2 focus:ring-salon-gold/20 outline-none transition-all"
                    placeholder="+34 600 000 000"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-salon-dark mb-2">Servicio de Interés</label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded-lg border border-salon-rose focus:border-salon-gold focus:ring-2 focus:ring-salon-gold/20 outline-none transition-all"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="corte">Corte & Estilo</option>
                    <option value="color">Coloración</option>
                    <option value="tratamiento">Tratamiento Capilar</option>
                    <option value="peinado">Peinado Especial</option>
                    <option value="manicure">Manicure/Pedicure</option>
                    <option value="maquillaje">Maquillaje</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-salon-dark mb-2">Mensaje</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-salon-rose focus:border-salon-gold focus:ring-2 focus:ring-salon-gold/20 outline-none transition-all resize-none"
                    placeholder="Cuéntanos más sobre lo que buscas..."
                  ></textarea>
                </div>
                
                <button type="submit" className="w-full btn-primary">
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-salon-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Scissors className="h-6 w-6 text-salon-gold" />
                <span className="font-playfair text-xl font-bold">Bella Donna</span>
              </div>
              <p className="text-white/70 text-sm">
                Tu destino de belleza y cuidado capilar en el corazón de la ciudad.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><Link href="#services" className="hover:text-salon-gold transition-colors">Servicios</Link></li>
                <li><Link href="#about" className="hover:text-salon-gold transition-colors">Nosotros</Link></li>
                <li><Link href="#gallery" className="hover:text-salon-gold transition-colors">Galería</Link></li>
                <li><Link href="#contact" className="hover:text-salon-gold transition-colors">Contacto</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>Corte & Estilo</li>
                <li>Coloración</li>
                <li>Tratamientos</li>
                <li>Peinados</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-salon-gold transition-all">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-salon-gold transition-all">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-salon-gold transition-all">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>&copy; 2024 Bella Donna Salon. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
