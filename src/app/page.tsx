'use client';

import { Check, Leaf, Clock, Shield, Sparkles, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function ChaLipoLandingPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const currentSlideRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        currentSlideRef.current = (currentSlideRef.current + 1) % 4;
        const offset = -currentSlideRef.current * 100;
        carouselRef.current.style.transform = `translateX(${offset}%)`;
        
        // Atualizar indicadores
        const indicators = document.querySelectorAll('[data-carousel-indicator]');
        indicators.forEach((indicator, index) => {
          if (index === currentSlideRef.current) {
            indicator.classList.add('bg-green-600', 'w-8');
            indicator.classList.remove('bg-gray-300');
          } else {
            indicator.classList.remove('bg-green-600', 'w-8');
            indicator.classList.add('bg-gray-300');
          }
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    currentSlideRef.current = index;
    if (carouselRef.current) {
      const offset = -index * 100;
      carouselRef.current.style.transform = `translateX(${offset}%)`;
      
      // Atualizar indicadores
      const indicators = document.querySelectorAll('[data-carousel-indicator]');
      indicators.forEach((indicator, i) => {
        if (i === index) {
          indicator.classList.add('bg-green-600', 'w-8');
          indicator.classList.remove('bg-gray-300');
        } else {
          indicator.classList.remove('bg-green-600', 'w-8');
          indicator.classList.add('bg-gray-300');
        }
      });
    }
  };
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;700;900&display=swap');
        
        * {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
        }
        
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
      
      {/* SEÇÃO 1: TOPO DA PÁGINA - O GANCHO */}
      <section className="relative bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl lg:text-6xl font-bold text-green-900 mb-6 leading-tight font-playfair">
                  O Segredo da Natureza para um<br />
                  <span className="text-green-600">Corpo Leve e Revitalizado</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed font-medium">
                  Descubra o Método Suíço que está ajudando mulheres a transformarem seus corpos de forma natural e prazerosa.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a 
                    href="https://www.ggcheckout.com/checkout/v2/uIim8DcPbzYVYI2hHjk0" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg text-center"
                  >
                    QUERO TRANSFORMAR AGORA
                  </a>
                  <button className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 rounded-lg font-bold text-lg transition-all">
                    SAIBA MAIS
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="relative z-10">
                  <img 
                    src="https://i.imgur.com/I6pfCdt.jpeg" 
                    alt="Chá Lipo Caseiro - Produto natural" 
                    className="rounded-2xl shadow-2xl w-full"
                  />
                </div>
                <div className="absolute -top-4 -right-4 bg-green-100 p-4 rounded-xl">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-100 p-4 rounded-xl">
                  <Sparkles className="w-8 h-8 text-green-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 2: A PROMESSA E A PROVA SOCIAL IMEDIATA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-green-900 mb-4 font-playfair">
                Oferta Especial por Tempo Limitado!
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* OFERTA PRINCIPAL */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-xl">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-green-900 mb-2 font-playfair">Transformação Completa</h3>
                  <p className="text-lg text-gray-600 font-medium">Com <strong className="text-green-700">Chá Lipo Caseiro</strong>, você potencializa seu metabolismo</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl mb-6 border-l-4 border-green-600">
                  <p className="text-gray-500 line-through mb-2">De R$ 19,90</p>
                  <div className="text-center">
                    <h1 className="text-5xl font-bold text-green-900 mb-2">
                      Por apenas <span className="text-green-600">R$ 8,90</span>
                    </h1>
                    <p className="text-lg text-gray-700 mb-2">ou 2x de R$ 4,45</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">Fórmula 100% Natural</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">Garantia de 30 dias</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">Entrega imediata após o pagamento</span>
                  </div>
                </div>
                
                <a 
                    href="https://www.ggcheckout.com/checkout/v2/uIim8DcPbzYVYI2hHjk0" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg text-center block"
                  >
                  SIM, QUERO TRANSFORMAR MEU CORPO AGORA!
                </a>
                <p className="text-center text-sm text-gray-500 mt-3">
                  Compra 100% Segura • Criptografia SSL
                </p>
              </div>
              
              {/* DEPOIMENTOS EM CARROSSEL */}
              <div>
                <h3 className="text-2xl font-bold text-green-900 mb-6 text-center lg:text-left font-playfair">
                  Histórias reais de quem conseguiu
                </h3>
                
                <div className="relative">
                  <div className="overflow-hidden rounded-2xl">
                    <div 
                      className="flex transition-transform duration-500 ease-in-out" 
                      id="carousel"
                      ref={carouselRef}
                    >
                      {/* Depoimento 1 - 5 estrelas */}
                      <div className="min-w-full bg-gray-50 p-8 rounded-2xl border-t-4 border-green-400">
                        <div className="flex items-start gap-4 mb-4">
                          <img 
                            src="https://i.imgur.com/OKyKvUp.jpeg" 
                            alt="Ana Rodrigues" 
                            className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                          />
                          <div className="flex-1">
                            <div className="flex mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            <p className="font-bold text-green-900 mb-1">— Ana Rodrigues, 34 anos</p>
                            <p className="text-sm text-gray-500">São Paulo, SP</p>
                          </div>
                        </div>
                        <p className="text-lg italic text-gray-700 leading-relaxed font-medium">
                          "Perdi 12kg em 8 semanas! O Chá Lipo Caseiro mudou completamente minha vida. Senti meu metabolismo acelerar desde a primeira semana e o melhor: sem efeitos colaterais. Recomendo para todas as minhas amigas!"
                        </p>
                      </div>
                      
                      {/* Depoimento 2 - 4 estrelas */}
                      <div className="min-w-full bg-gray-50 p-8 rounded-2xl border-t-4 border-green-400">
                        <div className="flex items-start gap-4 mb-4">
                          <img 
                            src="https://i.imgur.com/3giMEEm.jpeg" 
                            alt="Mariana Santos" 
                            className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                          />
                          <div className="flex-1">
                            <div className="flex mb-2">
                              {[...Array(4)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                              ))}
                              <Star className="w-5 h-5 text-gray-300" />
                            </div>
                            <p className="font-bold text-green-900 mb-1">— Mariana Santos, 28 anos</p>
                            <p className="text-sm text-gray-500">Rio de Janeiro, RJ</p>
                          </div>
                        </div>
                        <p className="text-lg italic text-gray-700 leading-relaxed font-medium">
                          "Estou muito satisfeita com os resultados! Já perdi 7kg em um mês e me sinto com muito mais energia. O sabor é agradável e a praticidade é perfeita para minha rotina corrida. Valeu cada centavo investido!"
                        </p>
                      </div>
                      
                      {/* Depoimento 3 - 5 estrelas */}
                      <div className="min-w-full bg-gray-50 p-8 rounded-2xl border-t-4 border-green-400">
                        <div className="flex items-start gap-4 mb-4">
                          <img 
                            src="https://i.imgur.com/S0f4vsx.jpeg" 
                            alt="Fernanda Lima" 
                            className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                          />
                          <div className="flex-1">
                            <div className="flex mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            <p className="font-bold text-green-900 mb-1">— Fernanda Lima, 41 anos</p>
                            <p className="text-sm text-gray-500">Belo Horizonte, MG</p>
                          </div>
                        </div>
                        <p className="text-lg italic text-gray-700 leading-relaxed font-medium">
                          "Depois de tentar de tudo, finalmente encontrei algo que funciona! Em 6 semanas perdi 15kg e minha autoestima está nas nuvens. O Chá Lipo Caseiro é simplesmente incrível, mudou não só meu corpo mas minha vida!"
                        </p>
                      </div>
                      
                      {/* Depoimento 4 - 4.5 estrelas */}
                      <div className="min-w-full bg-gray-50 p-8 rounded-2xl border-t-4 border-green-400">
                        <div className="flex items-start gap-4 mb-4">
                          <img 
                            src="https://i.imgur.com/o80A2Ky.jpeg" 
                            alt="Patricia Costa" 
                            className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                          />
                          <div className="flex-1">
                            <div className="flex mb-2 items-center">
                              {[...Array(4)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                              ))}
                              <div className="relative w-5 h-5">
                                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                                <div className="absolute top-0 left-0 w-1/2 h-full bg-gray-50" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}></div>
                              </div>
                            </div>
                            <p className="font-bold text-green-900 mb-1">— Patricia Costa, 37 anos</p>
                            <p className="text-sm text-gray-500">Porto Alegre, RS</p>
                          </div>
                        </div>
                        <p className="text-lg italic text-gray-700 leading-relaxed font-medium">
                          "Ótimo produto! Já perdi 9kg em 2 meses e o melhor é que não passei fome. O único motivo para não dar 5 estrelas é que demorei cerca de 10 dias para sentir os primeiros efeitos, mas depois foi tudo maravilhoso!"
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Indicadores do carrossel */}
                  <div className="flex justify-center mt-4 gap-2">
                    {[...Array(4)].map((_, i) => (
                      <button
                        key={i}
                        data-carousel-indicator
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-green-600 w-8' : 'bg-gray-300'}`}
                        onClick={() => goToSlide(i)}
                        aria-label={`Ir para depoimento ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="text-center mt-8 bg-green-50 p-4 rounded-xl">
                  <p className="text-green-700 font-bold text-lg">
                    🔥 <strong>Mais de 15.000 mulheres transformadas</strong> 🔥
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: A EXPLICAÇÃO - COMO FUNCIONA? */}
      <section className="py-16 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-green-900 mb-4 font-playfair">
                A Ciência por Trás da Transformação: O Método Suíço
              </h2>
              <p className="text-xl text-gray-600 font-medium">
                O que torna o Chá Lipo Caseiro tão eficaz? A resposta está na nossa fórmula exclusiva.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-8 font-medium">
                Meticulosamente formulado em laboratórios suíços, nosso chá combina extratos de ervas raras que trabalham em sinergia para acelerar seu metabolismo naturalmente. Cada ingrediente foi selecionado por suas propriedades terapêuticas comprovadas cientificamente.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
                <strong>O resultado? Uma ação poderosa que auxilia na:</strong>
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-lg h-fit">
                    <Sparkles className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-2 font-playfair">Ativação do Metabolismo</h4>
                    <p className="text-gray-600 font-medium">Ingredientes como chá verde e gengibre aceleram o metabolismo basal, fazendo seu corpo queimar mais calorias mesmo em repouso.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-lg h-fit">
                    <Leaf className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-2 font-playfair">Desintoxicação Profunda</h4>
                    <p className="text-gray-600 font-medium">Uma combinação de ervas detoxifica seu organismo, eliminando toxinas que prejudicam o metabolismo e causam inchaço.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-lg h-fit">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-2 font-playfair">Controle do Apetite</h4>
                    <p className="text-gray-600 font-medium">Nossa fórmula ajuda a regular os hormônios da fome, reduzindo a vontade de comer doces e alimentos industrializados.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-lg h-fit">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-2 font-playfair">Ação 24 Horas</h4>
                    <p className="text-gray-600 font-medium">Diferente de outros produtos, nosso chá continua atuando ao longo do dia, maximizando seus resultados.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: BENEFÍCIOS CLAROS - POR QUE EU QUERO ISSO? */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-green-900 mb-4 font-playfair">
                A Diferença que Transforma: Por Que o Chá Lipo Caseiro é Único?
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-bold text-green-900 mb-3 font-playfair">Resultados Visíveis e Rápidos</h3>
                <p className="text-gray-600 font-medium">Sinta a diferença na primeira semana e veja resultados visíveis em 30 dias ou menos.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-bold text-green-900 mb-3 font-playfair">Fórmula 100% Natural e Segura</h3>
                <p className="text-gray-600 font-medium">Nada de químicos ou substâncias artificiais. Apenas o poder da natureza em sua forma mais pura.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-bold text-green-900 mb-3 font-playfair">Praticidade para o seu Dia a Dia</h3>
                <p className="text-gray-600 font-medium">Basta 2 minutos pela manhã. Sem dietas restritivas ou exercícios extenuantes.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-bold text-green-900 mb-3 font-playfair">Exclusividade e Qualidade Suíça</h3>
                <p className="text-gray-600 font-medium">Uma fórmula desenvolvida nos melhores laboratórios da Suíça, com padrão de qualidade europeu.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: OFERTA FINAL E CHAMADA PARA AÇÃO (CTA) */}
      <section className="py-16 bg-gradient-to-b from-green-50 to-green-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-green-900 mb-4 font-playfair">
                  Não Perca Esta Oportunidade Única!
                </h2>
                <p className="text-xl text-gray-600 mb-6 font-medium">
                  Uma oferta especial com <span className="text-green-600 font-bold">55% de desconto</span> é por tempo limitado.
                </p>
                
                <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-8 inline-block">
                  <p className="text-red-600 font-bold text-lg">
                    ⏰ Últimas horas: A oferta termina em breve!
                  </p>
                </div>
              </div>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-green-900 mb-4 font-playfair">
                  Aproveite agora e garanta o seu!
                </h3>
                
                <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-xl mb-6">
                  <p className="text-2xl mb-2">Pacote Transformação Completa</p>
                  <p className="text-4xl font-bold mb-4">
                    Apenas R$ 8,90
                  </p>
                  <p className="text-xl">ou 2x de R$ 4,45 sem juros</p>
                </div>
                
                <a 
                    href="https://www.ggcheckout.com/checkout/v2/uIim8DcPbzYVYI2hHjk0" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-12 py-6 rounded-lg font-bold text-xl transition-all transform hover:scale-105 shadow-xl w-full lg:w-auto text-center block"
                  >
                  QUERO TRANSFORMAR MEU CORPO AGORA!
                </a>
                
                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700 font-medium">Garantia de 30 dias ou seu dinheiro de volta</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700 font-medium">Entrega imediata após o pagamento</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700 font-medium">Suporte personalizado de nutricionistas</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-green-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2 font-playfair">Chá Lipo Caseiro</h3>
            <p className="text-green-200 mb-4">Transformando vidas, um chá de cada vez</p>
            <div className="text-sm text-green-300">
              <p>© 2024 Chá Lipo Caseiro - Todos os direitos reservados</p>
              <p className="mt-2">Contato: contato@chalipocaseiro.com.br | (11) 9999-9999</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}