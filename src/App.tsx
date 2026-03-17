/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  CheckCircle2, 
  ShieldCheck, 
  MessageCircle,
  Star,
  Sparkles,
  Cloud,
  Cat,
  Dog,
  Heart,
  Play,
  Pause,
  RotateCcw,
  VolumeX
} from "lucide-react";

const Button = ({ children, className = "", onClick, href }: { children: ReactNode; className?: string; onClick?: () => void; href?: string }) => {
  const content = (
    <div
      className={`w-full py-4 px-8 rounded-2xl font-display font-bold text-lg md:text-xl transition-all duration-200 uppercase tracking-wide cartoon-border glossy-button flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <a 
        href={href} 
        className="w-full block no-underline"
        data-utmify-checkout="true"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {content}
        </motion.div>
      </a>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      {content}
    </motion.div>
  );
};

const Section = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <section className={`py-16 md:py-24 px-4 md:px-8 lg:px-16 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

const BonusCard = ({ title, description, oldPrice, index, icon, imageUrl }: { title: string; description: string; oldPrice: string; index: number; icon: string; imageUrl?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    className="bg-white p-5 md:p-6 rounded-[14px] border border-black/8 shadow-[0_2px_8px_rgba(0,0,0,0.06)] mb-8 relative overflow-hidden flex flex-col md:flex-row gap-6 items-center md:items-stretch h-full"
  >
    {imageUrl && (
      <div className="w-full md:w-48 h-48 md:h-auto flex-shrink-0 rounded-[10px] overflow-hidden border border-black/5">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    )}
    <div className="flex-1 flex flex-col justify-center">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-[38px] h-[38px] rounded-[10px] bg-bubblegum/10 flex items-center justify-center text-xl">
            {icon}
          </div>
          <h4 className="text-lg md:text-xl font-display font-bold text-cartoon-black leading-tight">
            {title}
          </h4>
        </div>
        <div className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
          GRÁTIS
        </div>
      </div>
      <p className="text-stone-600 mb-6 font-normal text-sm md:text-base leading-relaxed">{description}</p>
      <div className="mt-auto flex items-center gap-3">
        <span className="text-stone-400 line-through text-xs font-bold">De {oldPrice}</span>
        <span className="text-bubblegum font-display font-bold text-lg">GRÁTIS!</span>
      </div>
    </div>
  </motion.div>
);

const CustomVideoPlayer = ({ src, poster }: { src: string; poster?: string }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isEnded, setIsEnded] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);

  const handleInteraction = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      if (isMuted) {
        // Primeira interação: tira o mute e volta pro começo
        videoRef.current.muted = false;
        videoRef.current.currentTime = 0;
        videoRef.current.play();
        setIsMuted(false);
        setIsPlaying(true);
        setIsEnded(false);
      } else {
        // Interações seguintes: toggle play/pause
        if (videoRef.current.paused) {
          videoRef.current.play();
          setIsPlaying(true);
          setIsEnded(false);
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    }
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
      setIsEnded(false);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="relative group rounded-[2rem] overflow-hidden cartoon-border shadow-[8px_8px_0_0_rgba(45,45,45,1)] bg-black inline-block">
        <video
          ref={videoRef}
          className="max-w-full h-auto max-h-[85vh] block cursor-pointer mx-auto"
          poster={poster}
          onClick={handleInteraction}
          onEnded={() => {
            setIsPlaying(false);
            setIsEnded(true);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          autoPlay
          muted
          playsInline
        >
          <source src={src} type="video/mp4" />
          Seu navegador não suporta vídeos.
        </video>

        {/* Indicador de Mudo */}
        {isMuted && !isEnded && (
          <div className="absolute top-4 right-4 z-20 animate-bounce">
            <div className="bg-bubblegum text-white p-3 rounded-xl cartoon-border shadow-md flex items-center gap-2 font-display font-bold text-xs uppercase tracking-wider">
              <VolumeX size={18} />
              Clique para ouvir
            </div>
          </div>
        )}

        {/* Overlay Controls */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isPlaying && !isMuted ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          } bg-black/20 pointer-events-none`}
        >
        {!isEnded ? (
          <div
            onClick={handleInteraction}
            role="button"
            tabIndex={0}
            className="w-20 h-20 bg-white rounded-full cartoon-border shadow-lg flex items-center justify-center text-cartoon-black hover:scale-110 transition-transform pointer-events-auto cursor-pointer"
          >
            {isMuted ? (
              <Play size={40} fill="currentColor" className="ml-2" />
            ) : isPlaying ? (
              <Pause size={40} fill="currentColor" />
            ) : (
              <Play size={40} fill="currentColor" className="ml-2" />
            )}
          </div>
        ) : (
          <div
            onClick={handleReplay}
            role="button"
            tabIndex={0}
            className="bg-white px-8 py-4 rounded-2xl cartoon-border shadow-lg flex items-center gap-3 text-cartoon-black font-display font-bold uppercase hover:scale-105 transition-transform pointer-events-auto cursor-pointer"
          >
            <RotateCcw size={24} />
            Ver novamente
          </div>
        )}
      </div>
    </div>
  </div>
  );
};

export default function App() {
  const CHECKOUT_URL = "https://www.ggcheckout.com/checkout/v5/s2nT2NQ3GnVYMQU1IW97";
  const [checkoutUrlWithParams, setCheckoutUrlWithParams] = React.useState(CHECKOUT_URL);

  React.useEffect(() => {
    // Captura os parâmetros da URL atual e anexa ao link de checkout
    const params = window.location.search;
    if (params) {
      const separator = CHECKOUT_URL.includes('?') ? '&' : '?';
      // Remove o leading '?' se existir para evitar duplicação
      const cleanParams = params.startsWith('?') ? params.substring(1) : params;
      setCheckoutUrlWithParams(`${CHECKOUT_URL}${separator}${cleanParams}`);
    }
  }, []);

  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-cartoon-black font-sans selection:bg-bubblegum/30 overflow-x-hidden">
      {/* Top Announcement Bar */}
      <div className="bg-[#1A1A2E] py-3 px-4 text-center border-b-4 border-cartoon-black relative z-50">
        <p className="text-white text-xs md:text-sm font-display font-bold uppercase tracking-widest">
          🐾 Oferta especial por tempo limitado vagas encerrando!
        </p>
      </div>

      {/* Hero Section */}
      <header className="pt-[22rem] md:pt-48 pb-32 px-6 text-center md:text-left bg-[url('https://i.postimg.cc/7LJRB93f/Design-sem-nome-(19).png')] md:bg-[url('https://i.postimg.cc/tRxhYPBF/Design-sem-nome-(16).png')] bg-[length:100%_auto] bg-no-repeat md:bg-cover bg-top md:bg-center relative overflow-hidden border-b-8 border-baby-blue/20">
        <div className="absolute top-40 right-20 text-bubblegum/10 animate-pulse">
          <Heart size={80} fill="currentColor" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto md:mr-auto md:ml-12 lg:ml-24 relative z-10"
        >
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold leading-[1.15] text-cartoon-black mb-8 tracking-tight">
            Você sabe fazer crochê. <br />
            Mas ainda não está <br />
            <span className="text-bubblegum [text-shadow:_3px_3px_0_#2D2D2D]">ganhando dinheiro</span> <br />
            com isso.
          </h1>
          
          <p className="text-base md:text-xl text-stone-600 mb-10 max-w-2xl mx-auto md:ml-0 leading-relaxed font-normal italic">
            Descubra o passo a passo exato para transformar gatinhos e cachorrinhos de crochê em encomendas de R$ 150 a R$ 200 e construir uma renda real sem depender de patrão.
          </p>

          <div className="max-w-md mx-auto md:ml-0 relative">
            <Button 
              href={checkoutUrlWithParams}
              className="bg-brand-green hover:bg-brand-green-dark text-white text-2xl py-6"
            >
              Quero começar agora →
            </Button>
            <p className="mt-6 text-sm text-stone-400 font-bold flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-baby-blue" /> Pagamento 100% seguro · Acesso imediato
            </p>
          </div>
        </motion.div>
      </header>

      {/* Situation Section */}
      <Section className="bg-white rounded-t-[4rem] md:rounded-t-[6rem] -mt-12 relative z-20 border-t-8 border-bubblegum/10">
        <h2 className="text-3xl md:text-5xl font-display font-extrabold text-center mb-16 leading-tight">
          Reconhece essa <span className="text-[#E8577A] underline decoration-4 md:decoration-8 decoration-[#E8577A]/50 underline-offset-4 md:underline-offset-8">SITUAÇÃO</span>?
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { icon: "😔", title: "Renda de verdade", desc: "Você ama crochê, mas ainda não virou renda de verdade.", color: "bg-baby-blue" },
            { icon: "📦", title: "Preço justo", desc: "Você vende barato ou nem cobra fica sem jeito de precificar e acaba dando de presente.", color: "bg-bubblegum" },
            { icon: "⏱️", title: "Onde vender", desc: "Não sabe por onde começar a vender faz peças lindas, mas ninguém encontra seu trabalho.", color: "bg-egg-yolk" },
            { icon: "🧵", title: "Montagem demorada", desc: "Demora muito pra montar costurar orelhinhas e patinhas consome horas do seu dia.", color: "bg-baby-blue" },
            { icon: "🧶", title: "Lucro sumindo", desc: "Gasta mais do que ganha compra linha cara e no final o lucro some.", color: "bg-bubblegum" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4 p-5 rounded-[14px] border border-black/8 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] h-full"
            >
              <div className={`flex-shrink-0 w-[38px] h-[38px] ${item.color}/10 rounded-[10px] flex items-center justify-center text-xl mx-auto md:mx-0`}>
                {item.icon}
              </div>
              <div className="text-center md:text-left">
                <p className="text-stone-600 text-sm md:text-base leading-relaxed font-normal">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl md:text-2xl font-display font-bold text-cartoon-black">
            O problema não é o seu talento. <br />
            <span className="text-bubblegum">É que ninguém te ensinou a transformar crochê em negócio.</span>
          </p>
        </div>
      </Section>

      {/* Target Audience Section */}
      <Section className="bg-baby-blue/5">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-4">Para quem é este método?</h2>
          <p className="text-stone-600 text-lg font-normal">Este curso é para você se…</p>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            { icon: "✅", text: "Você já sabe o básico de crochê e quer transformar em renda" },
            { icon: "✅", text: "Você quer trabalhar em casa e montar seu próprio ateliê" },
            { icon: "✅", text: "Você já vende, mas quer cobrar mais caro e ter mais encomendas" },
            { icon: "✅", text: "Você quer uma renda extra sem depender de ninguém" },
            { icon: "❌", text: "Este curso não é para quem nunca pegou uma agulha na vida", isNegative: true },
          ].map((item, i) => (
            <div key={i} className={`p-6 rounded-2xl cartoon-border flex items-center gap-4 ${item.isNegative ? "bg-red-50" : "bg-white"}`}>
              <span className="text-2xl">{item.icon}</span>
              <p className={`font-bold ${item.isNegative ? "text-red-700" : "text-cartoon-black"}`}>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Deliverables Section */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <p className="text-bubblegum font-bold uppercase tracking-widest mb-2">Conteúdo completo</p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-4">O que está incluído no método</h2>
          <p className="text-stone-600 text-lg font-normal">Tudo que você precisa para sair do zero às primeiras encomendas</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            { icon: "📈", title: "Mapa do Lucro", desc: "Do zero às primeiras encomendas de R$ 150–200", color: "bg-baby-blue" },
            { icon: "🎥", title: "Videoaulas Detalhadas", desc: "Cada laçada em detalhe. Você segue sem travar", color: "bg-bubblegum" },
            { icon: "✨", title: "Acabamento de Grife", desc: "Pontos fechadinhos. Enchimento sem aparecer", color: "bg-egg-yolk" },
            { icon: "📲", title: "Ateliê no Celular", desc: "Acesse do sofá, da fila, de qualquer lugar", color: "bg-baby-blue" },
            { icon: "🧶", title: "Manual de Materiais", desc: "Qual linha comprar para gastar pouco e entregar luxo", color: "bg-bubblegum" },
            { icon: "⚡", title: "Montagem Rápida", desc: "Costure orelhinhas e patinhas na metade do tempo", color: "bg-egg-yolk" },
            { icon: "💬", title: "Comunidade VIP", desc: "Grupo com dicas de venda e modelos que mais vendem", color: "bg-baby-blue" },
            { icon: "♾️", title: "Acesso Vitalício", desc: "Suas aulas para sempre. Assista quando quiser", color: "bg-bubblegum" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col gap-3 p-5 rounded-[14px] border border-black/8 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] h-full"
            >
              <div className={`flex-shrink-0 w-[38px] h-[38px] ${item.color}/10 rounded-[10px] flex items-center justify-center text-xl`}>
                {item.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-cartoon-black text-[15px] mb-1">{item.title}</h3>
                <p className="text-stone-600 text-[13px] leading-relaxed font-normal">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button 
            href={checkoutUrlWithParams}
            className="bg-brand-green hover:bg-brand-green-dark text-white max-w-md mx-auto"
          >
            Quero acessar tudo →
          </Button>
        </div>
      </Section>

      {/* Bonuses Section */}
      <Section className="bg-bubblegum/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 rotate-12">
          <Sparkles size={200} />
        </div>
        <div className="text-center mb-16">
          <p className="text-bubblegum font-bold uppercase tracking-widest mb-2">Bônus exclusivos</p>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-4 text-cartoon-black">
            3 presentes que valem mais que o curso
          </h2>
          <p className="text-stone-600 text-lg font-normal">Incluídos sem custo extra para você começar mais rápido</p>
        </div>

        <div className="grid gap-6">
          <BonusCard 
            index={0}
            icon="🦁"
            title="Bônus 1 A Arca de Noé"
            description="50 moldes prontos de cachorrinhos, gatinhos e outros animais que são recordes de pedidos no Brasil. Você já tem tudo pronto para vender desde o primeiro dia."
            oldPrice="R$ 147,00"
            imageUrl="https://i.postimg.cc/9X4HSnSN/ff88c8f3cdd35037365df7eb051a6c03.jpg"
          />
          <BonusCard 
            index={1}
            icon="💬"
            title="Bônus 2 Script de Vendas"
            description="A frase exata para responder quando a cliente pergunta o preço e ela paga sem pedir desconto. Testada e aprovada por centenas de alunas."
            oldPrice="R$ 67,00"
            imageUrl="https://i.postimg.cc/65dgxJhc/2b1f9cdd2ff42de7a1090d82595875e7.jpg"
          />
          <BonusCard 
            index={2}
            icon="🚚"
            title="Bônus 3 Lista VIP de Fornecedores"
            description="Onde comprar fios e enchimento pela metade do preço do armarinho. Mais margem de lucro em cada peça que você vender."
            oldPrice="R$ 47,00"
            imageUrl="https://i.postimg.cc/QxrYbYrg/69c41e8fa3a470cb7185722352b2bc60.jpg"
          />
        </div>

        <div className="mt-16 text-center">
          <Button 
            href={checkoutUrlWithParams}
            className="bg-brand-green hover:bg-brand-green-dark text-white max-w-md mx-auto"
          >
            Quero os bônus agora →
          </Button>
        </div>
      </Section>



      {/* Testimonials Section */}
      <Section className="bg-baby-blue/5">
        <div className="text-center mb-12">
          <p className="text-bubblegum font-bold uppercase tracking-widest mb-2">Resultados reais</p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold leading-tight">
            O que nossas alunas estão dizendo
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto mb-16">
          <p className="text-center font-display font-bold text-cartoon-black mb-4 uppercase tracking-widest text-sm">Depoimento em vídeo</p>
          <CustomVideoPlayer 
            src="https://www.dropbox.com/scl/fi/t84tdvsbne731hbpfdf5p/0226-1.mp4?rlkey=2ymn66d80adespyw64d8fch9k&st=u752igg7&raw=1"
            poster="https://i.postimg.cc/jd3GxQ7F/image.png"
          />
          <p className="text-center mt-4 text-stone-500 font-bold">▶ Assista ao depoimento completo</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { img: "https://i.postimg.cc/pL37BhwT/img-0136-(2).png", initial: "MS", color: "bg-bubblegum" },
            { img: "https://i.postimg.cc/PxjRgGrH/img-0136-(1).png", initial: "AO", color: "bg-baby-blue" },
            { img: "https://i.postimg.cc/PJfFqmwb/img-0136.png", initial: "CS", color: "bg-egg-yolk" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-[14px] border border-black/8 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {item.initial}
                </div>
                <div className="font-bold text-sm">Aluna {i + 1}</div>
              </div>
              <div className="rounded-[10px] overflow-hidden border border-black/5">
                <img 
                  src={item.img} 
                  alt={`Depoimento ${i + 1}`} 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button 
            href={checkoutUrlWithParams}
            className="bg-brand-green hover:bg-brand-green-dark text-white max-w-md mx-auto"
          >
            Quero esses resultados →
          </Button>
        </div>
      </Section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-[#FBEAF0]">
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute -top-10 -left-10 animate-bounce">
            <Cloud size={100} className="text-white fill-white drop-shadow-lg" />
          </div>
          
          <div className="bg-white rounded-[14px] p-10 md:p-16 border border-black/8 shadow-[0_2px_8px_rgba(0,0,0,0.06)] text-center relative z-10">
            <div className="inline-block px-8 py-2 rounded-full bg-bubblegum text-white font-display font-bold text-sm uppercase tracking-widest mb-10 cartoon-border rotate-[-2deg]">
              Oferta especial
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-4 tracking-tight text-cartoon-black">
              Invista hoje. <br />
              <span className="text-bubblegum">Colha para sempre.</span>
            </h2>
            <p className="text-stone-500 font-bold mb-10">Acesso vitalício</p>
            
            <div className="space-y-4 mb-12 text-stone-500 font-bold text-lg md:text-xl max-w-sm mx-auto text-left">
              {[
                "Método Bichinhos Lucrativos completo",
                "50 moldes prontos (Arca de Noé)",
                "Script de vendas testado",
                "Lista VIP de fornecedores",
                "Comunidade VIP exclusiva",
                "Acesso vitalício"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 border-b-2 border-dashed border-stone-100 pb-2">
                  <CheckCircle2 className="text-brand-green w-5 h-5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mb-12 relative">
              <div className="bg-white inline-block p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-black/8 transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-1 md:gap-2">
                  <span className="text-2xl md:text-4xl font-display font-bold text-cartoon-black/40">R$</span>
                  <span className="text-6xl md:text-9xl font-display font-bold text-bubblegum">17,20</span>
                </div>
                <p className="text-stone-400 font-bold mt-4 text-base md:text-lg line-through">DE R$ 458,00</p>
              </div>
            </div>

            <Button 
              href={checkoutUrlWithParams}
              className="bg-brand-green hover:bg-brand-green-dark text-white text-2xl md:text-3xl py-6 md:py-8 shadow-[0_10px_20px_rgba(49,189,102,0.3)]"
            >
              Garantir minha vaga agora →
            </Button>
            <p className="mt-6 text-stone-400 font-bold uppercase tracking-widest text-sm">
              Pix · Cartão
            </p>
            <p className="mt-2 text-xs text-stone-400 font-bold">Pagamento único · Acesso imediato</p>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <Section>
        <div className="bg-white p-8 md:p-16 rounded-[14px] border border-black/8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="text-center md:text-left mb-12">
              <p className="text-cartoon-black font-bold uppercase tracking-widest mb-2">Risco zero para você</p>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold flex items-center justify-center md:justify-start gap-4 text-cartoon-black">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl border border-black/8 flex items-center justify-center shadow-md">
                  <ShieldCheck className="text-bubblegum w-8 h-8 md:w-10 md:h-10" />
                </div>
                Garantia blindada
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-5 rounded-[14px] bg-white border border-black/5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <div className="text-2xl mb-3">🔒</div>
                <h3 className="font-display font-bold text-xl mb-3 text-cartoon-black">
                  7 dias Dinheiro de volta
                </h3>
                <p className="text-stone-600 leading-relaxed text-sm font-normal">
                  Não gostou? Escreve "quero meu reembolso" e o valor volta pra você em até 24h. Sem perguntas.
                </p>
              </div>
              <div className="p-5 rounded-[14px] bg-white border border-black/5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <div className="text-2xl mb-3">🏆</div>
                <h3 className="font-display font-bold text-xl mb-3 text-cartoon-black">
                  30 dias Lucro ou eu pago
                </h3>
                <p className="text-stone-600 leading-relaxed text-sm font-normal">
                  Se em 30 dias seguindo o método seu faturamento não dobrar, devolvemos o dobro do valor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="text-center pb-32">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold mb-8 leading-tight">
          🐾 Sua jornada começa <span className="text-bubblegum">com um ponto</span>
        </h2>
        <p className="text-stone-600 mb-12 max-w-2xl mx-auto text-lg md:text-xl font-normal italic">
          Cada bichinho que você cria pode ser uma fonte de renda. Você já tem o talento. Agora você tem o método.
        </p>
        
        <div className="max-w-md mx-auto space-y-6">
          <Button 
            href={checkoutUrlWithParams}
            className="bg-brand-green hover:bg-brand-green-dark text-white text-2xl md:text-3xl py-6 md:py-8"
          >
            Dar o primeiro ponto →
          </Button>
          <div 
            role="button"
            tabIndex={0}
            className="flex items-center justify-center gap-3 w-full py-4 text-stone-500 font-display font-bold text-lg md:text-xl hover:text-bubblegum transition-colors group cursor-pointer"
          >
            <MessageCircle className="w-6 h-6 md:w-8 md:h-8 group-hover:animate-bounce" />
            Suporte via WhatsApp · Acesso em minutos
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-white py-24 px-6 text-center border-t-8 border-baby-blue/10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-14 h-14 bg-bubblegum rounded-2xl cartoon-border flex items-center justify-center text-white font-display font-bold text-3xl shadow-lg rotate-3">B</div>
            <span className="font-display font-bold text-3xl text-cartoon-black tracking-tight">Bichinhos <span className="text-bubblegum">Lucrativos</span></span>
          </div>
          <p className="text-stone-400 text-lg font-bold mb-8">
            © 2026 Bichinhos Lucrativos O Método Mais Fofo do Brasil 🐾
          </p>
          <div className="flex justify-center gap-10 text-sm text-stone-400 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-bubblegum transition-colors">Termos</a>
            <a href="#" className="hover:text-bubblegum transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
