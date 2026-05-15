import { useEffect, useRef, useState } from 'react';
import { MessageSquare, FileCheck, Cog, Package, Truck, ClipboardCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Contato',
    description: 'Fale conosco sobre sua ideia. Aceitamos diversos formatos de arquivos e descrições técnicas.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    number: '02',
    icon: FileCheck,
    title: 'Análise',
    description: 'Nossa equipe técnica analisa a viabilidade e sugere as melhores tecnologias e materiais.',
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    number: '03',
    icon: Cog,
    title: 'Produção',
    description: 'Processamento do pedido em nossas máquinas de alta performance com supervisão constante.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Inspeção',
    description: 'Verificação dimensional e de acabamento para garantir que tudo esteja conforme solicitado.',
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    number: '05',
    icon: Package,
    title: 'Preparação',
    description: 'Limpeza, pós-processamento e embalagem cuidadosa para máxima proteção.',
    color: 'from-blue-600 to-blue-800',
  },
  {
    number: '06',
    icon: Truck,
    title: 'Envio',
    description: 'Despacho rápido via transportadora ou CTT, com código de rastreio em tempo real.',
    color: 'from-cyan-600 to-cyan-800',
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            Nosso Processo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Como funciona nosso
            <span className="text-gradient"> atendimento</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Um processo simples e transparente para transformar sua ideia em um produto real,
            com acompanhamento em cada etapa da produção.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`group relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="relative glass rounded-2xl p-6 lg:p-8 h-full hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                  {/* Step Number */}
                  <div className="absolute -top-3 -right-3 w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10">
                    <span className="text-lg font-bold text-gradient">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>

                  {/* Connector Line - Desktop */}
                  {index < steps.length - 1 && index % 3 !== 2 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-white/20 to-transparent" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className={`mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { value: '500+', label: 'Projetos Entregues' },
            { value: '98%', label: 'Clientes Satisfeitos' },
            { value: '48h', label: 'Orçamento em até' },
            { value: '24h', label: 'Produção Expressa' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
