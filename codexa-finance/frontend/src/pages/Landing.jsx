import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Smartphone, BarChart3, Users, Zap } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Header/Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-codexa-blue to-codexa-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold gradient-text">Codexa Finance</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-codexa-blue transition">Recursos</a>
              <a href="#benefits" className="text-gray-600 hover:text-codexa-blue transition">Benefícios</a>
              <a href="#pricing" className="text-gray-600 hover:text-codexa-blue transition">Preços</a>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-codexa-blue hover:text-codexa-purple font-semibold transition">
                Entrar
              </Link>
              <Link to="/register" className="btn-primary">
                Começar Grátis
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Controle suas finanças com{' '}
              <span className="gradient-text">inteligência</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10">
              Sistema completo de gestão financeira pessoal. Simples, seguro e eficiente. 
              Comece a organizar seu dinheiro hoje mesmo! 💰
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-lg px-8 py-4">
                Criar Conta Grátis
              </Link>
              <a href="#features" className="btn-secondary text-lg px-8 py-4">
                Conhecer Recursos
              </a>
            </div>
            
            <div className="mt-16">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl mx-auto border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop" 
                  alt="Dashboard Preview" 
                  className="rounded-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tudo que você precisa para <span className="gradient-text">organizar suas finanças</span>
            </h2>
            <p className="text-xl text-gray-600">
              Ferramentas poderosas para controle total do seu dinheiro
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Controle Completo"
              description="Acompanhe todas suas receitas e despesas em tempo real com categorização automática"
            />
            <FeatureCard
              icon={<BarChart3 className="w-8 h-8" />}
              title="Relatórios Detalhados"
              description="Gráficos e análises para entender para onde seu dinheiro está indo"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="100% Seguro"
              description="Seus dados protegidos com criptografia de ponta a ponta"
            />
            <FeatureCard
              icon={<Smartphone className="w-8 h-8" />}
              title="Multi-dispositivo"
              description="Acesse de qualquer lugar - celular, tablet ou computador"
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="2 Usuários Inclusos"
              description="Compartilhe o controle financeiro com seu cônjuge ou parceiro"
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Rápido e Simples"
              description="Interface intuitiva que qualquer pessoa consegue usar"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Transforme sua <span className="gradient-text">vida financeira</span>
              </h2>
              <div className="space-y-6">
                <BenefitItem
                  title="Acabou a ansiedade"
                  description="Saiba exatamente quanto você tem e para onde está gastando"
                />
                <BenefitItem
                  title="Economize mais"
                  description="Identifique gastos desnecessários e poupe todo mês"
                />
                <BenefitItem
                  title="Atinja suas metas"
                  description="Planeje e acompanhe suas metas financeiras com facilidade"
                />
                <BenefitItem
                  title="Organize o cartão"
                  description="Nunca mais se assuste com a fatura do cartão de crédito"
                />
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-codexa-blue to-codexa-purple rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Comece hoje mesmo!</h3>
                <p className="text-lg mb-6">
                  Mais de 1.000 pessoas já estão organizando suas finanças com a Codexa
                </p>
                <Link to="/register" className="bg-white text-codexa-blue px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                  Criar Conta Grátis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Preços <span className="gradient-text">transparentes</span>
            </h2>
            <p className="text-xl text-gray-600">
              Sem pegadinhas. Sem taxas escondidas.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-codexa-blue">
              <div className="gradient-bg text-white p-8 text-center">
                <h3 className="text-3xl font-bold mb-2">Plano Completo</h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold">R$ 29,90</span>
                  <span className="text-xl mb-2">/mês</span>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  <PricingFeature text="2 usuários inclusos" />
                  <PricingFeature text="Transações ilimitadas" />
                  <PricingFeature text="Relatórios completos" />
                  <PricingFeature text="Suporte prioritário" />
                  <PricingFeature text="Backup automático" />
                  <PricingFeature text="Sem anúncios" />
                </ul>
                <Link to="/register" className="btn-primary w-full text-center block">
                  Começar Agora
                </Link>
                <p className="text-center text-sm text-gray-500 mt-4">
                  7 dias de teste grátis. Cancele quando quiser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-codexa-blue to-codexa-purple rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <span className="text-xl font-bold">Codexa Finance</span>
              </div>
              <p className="text-gray-400">
                Gestão financeira inteligente e segura
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition">Recursos</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Preços</a></li>
                <li><a href="#benefits" className="hover:text-white transition">Benefícios</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
                <li><a href="#" className="hover:text-white transition">LGPD</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Codexa Finance. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="card hover:scale-105 transition-transform">
    <div className="text-codexa-blue mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const BenefitItem = ({ title, description }) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
      <span className="text-green-600 font-bold">✓</span>
    </div>
    <div>
      <h4 className="font-bold text-lg mb-1">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const PricingFeature = ({ text }) => (
  <li className="flex items-center gap-3">
    <span className="text-green-500 text-xl">✓</span>
    <span className="text-gray-700">{text}</span>
  </li>
);

export default Landing;
