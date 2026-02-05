import { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';

export const metadata: Metadata = {
  title: `Sobre Nós | ${siteConfig.name}`,
  description: 'Conheça a história do Seu Batista Chopp e Lanches, uma lanchonete familiar em Marília-SP com os melhores lanches e pizzas da região.',
};

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-orange-500 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossa História</h1>
          <p className="text-lg text-red-100 max-w-2xl mx-auto">
            Conheça o Seu Batista Chopp e Lanches, uma lanchonete familiar que nasceu do amor pela boa comida e pelo acolhimento.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-8">
              <p className="text-xl text-gray-800 italic mb-0">
                &quot;Mais do que lanches e pizzas, servimos momentos de felicidade para famílias e amigos.&quot;
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">O Começo de Tudo</h2>
            <p className="text-gray-600 mb-6">
              O Seu Batista Chopp e Lanches nasceu de um sonho simples: criar um lugar onde as pessoas pudessem se sentir em casa enquanto saboreiam lanches deliciosos e um chopp bem gelado. Localizado no coração do Jardim Maria Izabel, em Marília, nossa lanchonete se tornou um ponto de encontro para famílias, casais e grupos de amigos que buscam qualidade, sabor e um atendimento acolhedor.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Nossa Missão</h2>
            <p className="text-gray-600 mb-6">
              Acreditamos que a comida tem o poder de unir pessoas. Por isso, cada lanche, cada pizza e cada porção que preparamos carrega dedicação e carinho. Utilizamos ingredientes frescos e selecionados, receitas que combinam tradição e inovação, tudo para proporcionar a melhor experiência gastronômica para você e sua família.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ambiente para Todos</h2>
            <p className="text-gray-600 mb-6">
              Nosso espaço foi pensado para acolher pessoas de todas as idades. Das crianças aos avós, todos são bem-vindos aqui. O ambiente familiar e descontraído faz do Seu Batista o lugar perfeito para celebrar momentos especiais ou simplesmente aproveitar uma noite agradável com quem você ama.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Nossos Valores
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🍔</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Qualidade</h3>
              <p className="text-gray-600">
                Ingredientes frescos e selecionados para garantir o melhor sabor em cada pedido.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Carinho</h3>
              <p className="text-gray-600">
                Cada prato é preparado com dedicação, como se fosse para nossa própria família.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Família</h3>
              <p className="text-gray-600">
                Um ambiente acolhedor onde todos são bem-vindos, de todas as idades.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Venha nos Conhecer!</h2>
            <p className="text-red-100 mb-8 max-w-2xl mx-auto">
              Estamos de portas abertas de terça a domingo, das 17h às 00h. Venha saborear nossos lanches e viver momentos especiais com a família e amigos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/cardapio"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-red-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
              >
                Ver Cardápio
              </Link>
              <a
                href={siteConfig.address.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Como Chegar
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-sm text-red-100 mb-2">Nosso endereço:</p>
              <p className="font-medium">{siteConfig.address.full}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
