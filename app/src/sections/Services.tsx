import { useEffect, useRef, useState } from 'react';
import { Box, Layers, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface Service {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  materials: string[];
  gradient: string;
  glowClass: string;
}

// Service data moved inside component for translation support

const Services = () => {
  const { language, t } = useLanguage();

  const services: Service[] = [
    {
      id: '3d-printing',
      icon: Box,
      title: t('services.3d.title'),
      subtitle: t('services.3d.subtitle'),
      description: t('services.3d.description'),
      features: [
        t('services.3d.f1'),
        t('services.3d.f2'),
        t('services.3d.f3'),
        t('services.3d.f4'),
        t('services.3d.f5'),
      ],
      materials: [t('services.3d.m1'), t('services.3d.m2'), t('services.3d.m3'), t('services.3d.m4')],
      gradient: 'from-blue-500 to-blue-700',
      glowClass: 'glow-blue',
    },
    {
      id: 'cnc',
      icon: Layers,
      title: t('services.cnc.title'),
      subtitle: t('services.cnc.subtitle'),
      description: t('services.cnc.description'),
      features: [
        t('services.cnc.f1'),
        t('services.cnc.f2'),
        t('services.cnc.f3'),
        t('services.cnc.f4'),
        t('services.cnc.f5'),
      ],
      materials: ['Alumínio', 'Aço', 'Latão', 'Cobre'],
      gradient: 'from-cyan-500 to-cyan-700',
      glowClass: 'glow-accent',
    },
    {
      id: 'laser',
      icon: Sparkles,
      title: t('services.laser.title'),
      subtitle: t('services.laser.subtitle'),
      description: t('services.laser.description'),
      features: [
        t('services.laser.f1'),
        t('services.laser.f2'),
        t('services.laser.f3'),
        t('services.laser.f4'),
        t('services.laser.f5'),
      ],
      materials: ['Madeira', 'MDF', 'Acrílico', 'Couro', 'Vidro'],
      gradient: 'from-blue-400 to-cyan-500',
      glowClass: 'glow-cyan',
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<string>('3d-printing');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const activeServiceData = services.find((s) => s.id === activeService);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[100px]" />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            {t('services.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('services.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('services.desc')}
          </p>
        </div>

        {/* Service Selector - Mobile */}
        <div className={`lg:hidden mb-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-wrap gap-2 justify-center">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeService === service.id
                    ? 'bg-gradient-to-r ' + service.gradient + ' text-white'
                    : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
        </div>

        {/* Services Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Service Cards - Desktop Sidebar */}
          <div className={`hidden lg:flex lg:col-span-4 flex-col gap-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`group relative text-left p-6 rounded-2xl transition-all duration-500 ${
                    activeService === service.id
                      ? 'bg-white/10 border border-white/20'
                      : 'bg-white/5 border border-transparent hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${activeService === service.id ? service.glowClass : ''}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                    </div>
                  </div>
                  {activeService === service.id && (
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full bg-gradient-to-b ${service.gradient}`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Service Details */}
          <div className={`lg:col-span-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {activeServiceData && (
              <div className="glass rounded-3xl p-6 sm:p-8 lg:p-10 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeServiceData.gradient} flex items-center justify-center ${activeServiceData.glowClass}`}>
                    <activeServiceData.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">{activeServiceData.title}</h3>
                    <p className="text-muted-foreground">{activeServiceData.subtitle}</p>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {activeServiceData.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                      {language === 'pt' ? 'Vantagens' : 'Advantages'}
                    </h4>
                    <ul className="space-y-3">
                      {activeServiceData.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${activeServiceData.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Materials */}
                  <div>
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                      {language === 'pt' ? 'Materiais' : 'Materials'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeServiceData.materials.map((material, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-muted-foreground border border-white/10"
                        >
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={scrollToContact}
                  className={`bg-gradient-to-r ${activeServiceData.gradient} hover:opacity-90 text-white font-semibold px-6 py-5 transition-all duration-300 group`}
                >
                  {t('hero.cta.quote')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
