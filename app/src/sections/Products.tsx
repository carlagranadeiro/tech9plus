import { useEffect, useRef, useState } from 'react';
import { Box, Layers, Sparkles, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface Product {
  id: number;
  title: string;
  category: string;
  description: string;
  service: '3d' | 'cnc' | 'laser';
  icon: React.ElementType;
  image?: string;
  video?: string;
}

// Product data moved inside component for translation support

import { useLanguage } from '@/contexts/LanguageContext';

const Products = () => {
  const { language, t } = useLanguage();
  
  const products: Product[] = [
    {
      id: 1,
      title: language === 'pt' ? 'Protótipos Funcionais' : 'Functional Prototypes',
      category: language === 'pt' ? 'Engenharia' : 'Engineering',
      description: language === 'pt' ? 'Protótipos de peças mecânicas para testes de encaixe, funcionalidade e validação de design antes da produção em massa.' : 'Mechanical part prototypes for fit testing, functionality, and design validation before mass production.',
      service: '3d',
      icon: Box,
      image: 'fotos/impressao3d_01.webp',
    },
    {
      id: 2,
      title: language === 'pt' ? 'Sinalização e Letreiros' : 'Signage and Lettering',
      category: language === 'pt' ? 'Comercial' : 'Commercial',
      description: language === 'pt' ? 'Soluções de sinalização interna e externa usinadas em CNC para máxima durabilidade e acabamento premium.' : 'Internal and external signage solutions machined on CNC for maximum durability and premium finish.',
      service: 'cnc',
      icon: Layers,
      image: 'fotos/real-cnc-sinalizacao.jpg',
      video: 'fotos/video-cnc.mp4',
    },
    {
      id: 3,
      title: language === 'pt' ? 'Gravação em Acrílico' : 'Acrylic Engraving',
      category: language === 'pt' ? 'Personalização' : 'Customization',
      description: language === 'pt' ? 'Gravação a laser de alta precisão em acrílico, ideal para troféus, sinalização luminosa e brindes exclusivos.' : 'High-precision laser engraving on acrylic, ideal for trophies, luminous signage and exclusive gifts.',
      service: 'laser',
      icon: Sparkles,
      image: 'fotos/real-laser-gravacao-1-acrilico_1.webp',
      video: 'fotos/gravação_laser_acrilico_1.mp4',
    },
    {
      id: 4,
      title: language === 'pt' ? 'Maquetes e Modelos' : 'Models and Mockups',
      category: language === 'pt' ? 'Arquitetura' : 'Architecture',
      description: language === 'pt' ? 'Criação de maquetes arquitetónicas e modelos volumétricos com alto nível de detalhe através de impressão 3D.' : 'Creation of architectural models and volumetric mockups with a high level of detail through 3D printing.',
      service: '3d',
      icon: Box,
      image: 'fotos/real-3d-maquete.jpg',
    },
    {
      id: 5,
      title: language === 'pt' ? 'Personalização Laser' : 'Laser Customization',
      category: language === 'pt' ? 'Decorativo' : 'Decorative',
      description: language === 'pt' ? 'Gravação e corte a laser em diversos materiais para criar peças decorativas e utilitários personalizados.' : 'Laser engraving and cutting on various materials to create decorative pieces and custom utilities.',
      service: 'laser',
      icon: Sparkles,
      image: 'fotos/real-laser-gravacao-2.webp',
    },
    {
      id: 6,
      title: language === 'pt' ? 'Workshop & Produção' : 'Workshop & Production',
      category: language === 'pt' ? 'Bastidores' : 'Behind the Scenes',
      description: language === 'pt' ? 'O nosso espaço de trabalho onde a tecnologia se encontra com a criatividade para dar vida aos seus projetos.' : 'Our workspace where technology meets creativity to bring your projects to life.',
      service: 'cnc',
      icon: Layers,
      image: 'fotos/about-workshop.jpg',
    },
  ];

  const serviceLabels = {
    '3d': { label: t('services.3d.title'), color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    'cnc': { label: 'CNC', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
    'laser': { label: 'Gravação e corte a laser', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  };

  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<'all' | '3d' | 'cnc' | 'laser'>('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredProducts = filter === 'all' ? products : products.filter((p) => p.service === filter);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            {t('products.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('products.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('products.desc')}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'all'
                ? 'bg-white text-background'
                : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
            }`}
          >
            {t('products.all')}
          </button>
          <button
            onClick={() => setFilter('3d')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === '3d'
                ? 'bg-blue-500 text-white'
                : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
            }`}
          >
            {t('services.3d.title')}
          </button>
          <button
            onClick={() => setFilter('cnc')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'cnc'
                ? 'bg-cyan-500 text-white'
                : 'bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20'
            }`}
          >
            CNC
          </button>
          <button
            onClick={() => setFilter('laser')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'laser'
                ? 'bg-blue-500 text-white'
                : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
            }`}
          >
            Gravação e corte a laser
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => {
            const Icon = product.icon;
            const serviceInfo = serviceLabels[product.service];
            return (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={`group relative glass rounded-2xl p-6 cursor-pointer transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Service Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${serviceInfo.color}`}>
                    {serviceInfo.label}
                  </span>
                </div>

                {/* Media Container */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-white/5">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  {product.video && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-background/80 backdrop-blur-sm rounded text-[10px] font-bold text-white uppercase tracking-wider">
                      {language === 'pt' ? 'Vídeo' : 'Video'}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mt-1 mb-3 group-hover:text-gradient transition-all duration-300">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-white/10">
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Detail Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="bg-card border-white/10 max-w-lg">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              {selectedProduct && (
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                  <selectedProduct.icon className="w-6 h-6 text-white" />
                </div>
              )}
              <div>
                <DialogTitle className="text-xl font-bold text-white">
                  {selectedProduct?.title}
                </DialogTitle>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">
                  {selectedProduct?.category}
                </span>
              </div>
            </div>
            <DialogDescription className="text-muted-foreground pt-4">
              {selectedProduct?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            {selectedProduct?.video ? (
              <div className="rounded-xl overflow-hidden aspect-video bg-black mb-4">
                <video
                  src={selectedProduct.video}
                  controls
                  autoPlay
                  loop
                  muted
                  className="w-full h-full object-contain"
                />
              </div>
            ) : selectedProduct?.image ? (
              <div className="rounded-xl overflow-hidden aspect-video bg-white/5 mb-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}
            <div className="flex justify-between items-center mt-6">
              <span className={`inline-block px-3 py-1.5 rounded-lg text-sm font-medium border ${
                selectedProduct ? serviceLabels[selectedProduct.service].color : ''
              }`}>
                {selectedProduct && serviceLabels[selectedProduct.service].label}
              </span>
              <Button
                variant="outline"
                className="border-white/10 hover:bg-white/5 text-white"
                onClick={() => setSelectedProduct(null)}
              >
                {language === 'pt' ? 'Fechar' : 'Close'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Products;
