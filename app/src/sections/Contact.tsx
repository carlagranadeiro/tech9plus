import { useEffect, useRef, useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle, Loader2, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useLanguage } from '@/contexts/LanguageContext';

const Contact = () => {
  const { language, t } = useLanguage();

  const contactInfo = [
    {
      icon: Phone,
      title: language === 'pt' ? 'Telefone / WhatsApp' : 'Phone / WhatsApp',
      value: '+351 965 014 578',
      href: 'https://wa.me/351965014578',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'geral@tech9plus.pt',
      href: 'mailto:geral@tech9plus.pt',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: MapPin,
      title: language === 'pt' ? 'Localização' : 'Location',
      value: 'Centro Comercial Charlot, Loja 9, Loulé',
      href: 'https://maps.app.goo.gl/3f8H2k9Lz6L2',
      color: 'from-cyan-400 to-cyan-600',
    },
    {
      icon: Facebook,
      title: 'Facebook',
      value: language === 'pt' ? 'Siga-nos no Facebook' : 'Follow us on Facebook',
      href: 'https://www.facebook.com/profile.php?id=100081072357115',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      value: language === 'pt' ? 'Siga-nos no Instagram' : 'Follow us on Instagram',
      href: 'https://www.instagram.com/tech9plus/',
      color: 'from-pink-500 to-rose-500',
    },
  ];
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    files: null as FileList | null,
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      files: null,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        files: e.target.files,
      }));
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            {t('nav.contact')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">
                    {t('contact.form.name')} <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">
                    {t('contact.form.email')} <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">
                    {t('contact.form.phone')}
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+351 965 014 578"
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 focus:ring-blue-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-white">
                    {t('contact.form.service')}
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, service: value }))}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-blue-500/20">
                      <SelectValue placeholder="Selecione um serviço" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-white/10">
                      <SelectItem value="3d">Impressão 3D</SelectItem>
                      <SelectItem value="cnc">Fresagem CNC</SelectItem>
                      <SelectItem value="laser">Gravação e corte a laser</SelectItem>
                      <SelectItem value="multiple">Múltiplos serviços</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <Label htmlFor="message" className="text-white">
                  {t('contact.form.message')} <span className="text-red-400">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Descreva seu projeto, quantidade, materiais preferidos, prazo..."
                  required
                  rows={5}
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500/50 focus:ring-blue-500/20 resize-none"
                />
              </div>

              <div className="space-y-2 mb-8">
                <Label htmlFor="attachments" className="text-white">
                  {t('contact.form.files')}
                </Label>
                <div className="relative group">
                  <Input
                    id="attachments"
                    name="attachments"
                    type="file"
                    onChange={handleFileChange}
                    multiple
                    className="bg-white/5 border-white/10 text-white file:bg-blue-500 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4 file:hover:bg-blue-600 file:transition-colors cursor-pointer"
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Formatos aceites: .jpg, .png, .pdf, .step, .stl, .dxf (Máx. 10MB)
                  </p>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold py-6 transition-all duration-300 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    {t('contact.form.sending')}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    {t('contact.form.submit')}
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition-all duration-300"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground">{info.title}</h4>
                      <p className="text-white font-semibold group-hover:text-gradient transition-all duration-300">
                        {info.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Google Map */}
            <div className="mt-8 rounded-2xl overflow-hidden glass border border-white/10 h-[300px]">
              <iframe
                src="https://maps.google.com/maps?q=Centro%20Comercial%20Charlot%20Loja%209%20Loul%C3%A9&t=&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Quick CTA */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <h4 className="text-lg font-semibold text-white mb-2">
                {t('contact.whatsapp.title')}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                {t('contact.whatsapp.desc')}
              </p>
              <a
                href="https://wa.me/351965014578"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold">
                  <Phone className="w-5 h-5 mr-2" />
                  {t('contact.whatsapp.btn')}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          <DialogHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <DialogTitle className="text-2xl font-bold text-white">
              {t('contact.success.title')}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2">
              {t('contact.success.desc')}
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={() => setShowSuccess(false)}
            className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white"
          >
            Entendi
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Contact;
