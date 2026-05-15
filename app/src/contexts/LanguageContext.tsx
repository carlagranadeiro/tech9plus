import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    'nav.home': 'Início',
    'nav.services': 'Serviços',
    'nav.about': 'Sobre',
    'nav.products': 'Produtos',
    'nav.contact': 'Contato',
    'hero.badge': 'A Nova Era da Fabricação Digital',
    'hero.title1': 'Dê vida às suas',
    'hero.title2': 'criações digitais',
    'hero.subtitle': 'Serviços especializados de Impressão 3D, CNC e Gravação e corte a laser. Tecnologia de ponta para prototipagem e produção em série.',
    'hero.cta.quote': 'Solicitar Orçamento',
    'hero.cta.gallery': 'Explorar Galeria',
    'services.badge': 'Nossos Serviços',
    'services.title': 'Tecnologia de ponta para seus projetos',
    'services.desc': 'Oferecemos soluções completas de fabricação digital com equipamentos de última geração e equipe especializada para garantir a melhor qualidade.',
    'services.cta': 'Saiba mais sobre este serviço',
    'services.materials': 'Materiais comuns:',
    'services.3d.title': 'Impressão 3D',
    'services.3d.desc': 'De modelos simples a protótipos funcionais',
    'services.3d.subtitle': 'FDM, SLA e Resina',
    'services.3d.description': 'Transformamos as suas ideias em realidade com uma ampla gama de materiais, incluindo plásticos, resinas, metais e cerâmicas. Ajudamos a selecionar o material mais adequado para o sucesso do seu projeto.',
    'services.3d.f1': 'Prototipagem rápida e funcional',
    'services.3d.f2': 'Geometrias complexas e detalhadas',
    'services.3d.f3': 'Variedade de materiais técnicos',
    'services.3d.f4': 'Personalização sob medida',
    'services.3d.f5': 'Soluções de alta qualidade',
    'services.3d.m1': 'Plásticos',
    'services.3d.m2': 'Resinas',
    'services.3d.m3': 'Metais',
    'services.3d.m4': 'Cerâmicas',
    'services.cnc.title': 'Fresagem CNC',
    'services.cnc.desc': 'Usinagem de alta precisão para projetos robustos',
    'services.cnc.subtitle': 'Precisão e Robustez',
    'services.cnc.description': 'Serviços de usinagem e fresamento CNC que garantem a precisão exigida pelos seus projetos mais desafiadores. Trabalhamos com uma variedade de metais e polímeros.',
    'services.cnc.f1': 'Usinagem de alta precisão',
    'services.cnc.f2': 'Acabamento industrial',
    'services.cnc.f3': 'Produção de peças únicas ou em série',
    'services.cnc.f4': 'Compatibilidade com diversos metais',
    'services.cnc.f5': 'Controle de qualidade rigoroso',
    'services.laser.title': 'Gravação e corte a laser',
    'services.laser.desc': 'Gravação e corte a laser em madeira, acrílico e metais',
    'services.laser.subtitle': 'Detalhamento Impecável',
    'services.laser.description': 'Corte e gravação em alta definição para personalização e fabricação de componentes. Ideal para brindes, sinalização e peças decorativas.',
    'services.laser.f1': 'Corte preciso em acrílico e madeira',
    'services.laser.f2': 'Gravação em superfícies diversas',
    'services.laser.f3': 'Alta velocidade de processamento',
    'services.laser.f4': 'Detalhes minúsculos com clareza',
    'services.laser.f5': 'Ideal para personalização',
    'about.badge': 'Sobre a Tech 9+',
    'about.title': 'Onde a tecnologia encontra a criatividade',
    'about.desc': 'Na Tech 9+, somos apaixonados por transformar conceitos digitais em objetos físicos tangíveis. Equipados com as mais recentes tecnologias de fabricação digital, oferecemos um serviço personalizado que combina precisão industrial com sensibilidade artística.',
    'about.team.title': 'Equipa Especializada',
    'about.team.desc': 'Técnicos qualificados prontos para aconselhar sobre os melhores materiais e processos para o seu projeto.',
    'about.innov.title': 'Inovação Constante',
    'about.innov.desc': 'Investimos continuamente em novos equipamentos e softwares para oferecer as soluções mais avançadas do mercado.',
    'contact.title': 'Vamos transformar sua ideia em realidade',
    'contact.subtitle': 'Preencha o formulário abaixo ou entre em contato diretamente. Responderemos em até 24 horas úteis.',
    'contact.form.name': 'Nome completo',
    'contact.form.email': 'E-mail',
    'contact.form.phone': 'Telefone/WhatsApp',
    'contact.form.service': 'Serviço de interesse',
    'contact.form.message': 'Descrição do projeto',
    'contact.form.files': 'Anexar ficheiros (Fotos, Desenhos técnicos, etc.)',
    'contact.form.submit': 'Enviar Solicitação',
    'contact.form.sending': 'Enviando...',
    'contact.success.title': 'Solicitação Enviada!',
    'contact.success.desc': 'Recebemos sua solicitação de orçamento. Nossa equipe entrará em contato em até 24 horas úteis.',
    'contact.whatsapp.title': 'Prefere conversar no WhatsApp?',
    'contact.whatsapp.desc': 'Clique no botão abaixo e fale diretamente conosco para um atendimento mais rápido.',
    'contact.whatsapp.btn': 'Conversar no WhatsApp',
    'products.badge': 'Galeria de Projetos',
    'products.title': 'Conheça nosso trabalho',
    'products.desc': 'Explore alguns dos projetos que realizamos para nossos clientes. Cada peça é tratada com o máximo cuidado e precisão.',
    'products.all': 'Todos',
    'products.view': 'Ver Detalhes',
  },
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.products': 'Products',
    'nav.contact': 'Contact',
    'hero.badge': 'The New Era of Digital Fabrication',
    'hero.title1': 'Bring your',
    'hero.title2': 'digital creations to life',
    'hero.subtitle': 'Specialized 3D Printing, CNC, and Laser Cutting & Engraving services. Cutting-edge technology for prototyping and mass production.',
    'hero.cta.quote': 'Request a Quote',
    'hero.cta.gallery': 'Explore Gallery',
    'services.badge': 'Our Services',
    'services.title': 'Cutting-edge technology for your projects',
    'services.desc': 'We offer complete digital fabrication solutions with state-of-the-art equipment and an expert team to ensure the best quality.',
    'services.cta': 'Learn more about this service',
    'services.materials': 'Common materials:',
    'services.3d.title': '3D Printing',
    'services.3d.desc': 'From simple models to functional prototypes',
    'services.3d.subtitle': 'FDM, SLA and Resin',
    'services.3d.description': 'We transform your ideas into reality with a wide range of materials, including plastics, resins, metals and ceramics. We help select the most suitable material for the success of your project.',
    'services.3d.f1': 'Fast and functional prototyping',
    'services.3d.f2': 'Complex and detailed geometries',
    'services.3d.f3': 'Variety of technical materials',
    'services.3d.f4': 'Bespoke customization',
    'services.3d.f5': 'High-quality solutions',
    'services.3d.m1': 'Plastics',
    'services.3d.m2': 'Resins',
    'services.3d.m3': 'Metals',
    'services.3d.m4': 'Ceramics',
    'services.cnc.title': 'CNC Milling',
    'services.cnc.desc': 'High-precision machining for robust projects',
    'services.cnc.subtitle': 'Precision and Robustness',
    'services.cnc.description': 'CNC machining and milling services that guarantee the precision required by your most challenging projects. We work with a variety of metals and polymers.',
    'services.cnc.f1': 'High-precision machining',
    'services.cnc.f2': 'Industrial finish',
    'services.cnc.f3': 'Production of single pieces or in series',
    'services.cnc.f4': 'Compatibility with various metals',
    'services.cnc.f5': 'Strict quality control',
    'services.laser.title': 'Laser Cutting & Engraving',
    'services.laser.desc': 'Precision in wood, acrylic, and metals',
    'services.laser.subtitle': 'Impeccable Detailing',
    'services.laser.description': 'High-definition cutting and engraving for customization and component manufacturing. Ideal for gifts, signage and decorative pieces.',
    'services.laser.f1': 'Precise cutting in acrylic and wood',
    'services.laser.f2': 'Engraving on various surfaces',
    'services.laser.f3': 'High processing speed',
    'services.laser.f4': 'Tiny details with clarity',
    'services.laser.f5': 'Ideal for customization',
    'about.badge': 'About Tech 9+',
    'about.title': 'Where technology meets creativity',
    'about.desc': 'At Tech 9+, we are passionate about transforming digital concepts into tangible physical objects. Equipped with the latest digital fabrication technologies, we offer a personalized service that combines industrial precision with artistic sensitivity.',
    'about.team.title': 'Expert Team',
    'about.team.desc': 'Qualified technicians ready to advise on the best materials and processes for your project.',
    'about.innov.title': 'Constant Innovation',
    'about.innov.desc': 'We continuously invest in new equipment and software to offer the most advanced solutions on the market.',
    'contact.title': "Let's turn your idea into reality",
    'contact.subtitle': 'Fill out the form below or contact us directly. We will respond within 24 business hours.',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone/WhatsApp',
    'contact.form.service': 'Service of interest',
    'contact.form.message': 'Project description',
    'contact.form.files': 'Attach files (Photos, Technical drawings, etc.)',
    'contact.form.submit': 'Send Request',
    'contact.form.sending': 'Sending...',
    'contact.success.title': 'Request Sent!',
    'contact.success.desc': 'We have received your quote request. Our team will contact you within 24 business hours.',
    'contact.whatsapp.title': 'Prefer to chat on WhatsApp?',
    'contact.whatsapp.desc': 'Click the button below and talk directly with us for faster service.',
    'contact.whatsapp.btn': 'Chat on WhatsApp',
    'products.badge': 'Project Gallery',
    'products.title': 'Discover our work',
    'products.desc': 'Explore some of the projects we have completed for our clients. Each piece is treated with the utmost care and precision.',
    'products.all': 'All',
    'products.view': 'View Details',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['pt']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
