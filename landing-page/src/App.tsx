import "./App.css";
import { Link } from "react-router";

function App() {
  return (
    <div className="bg-surface text-on-surface">
      <main className="pt-20">
        <section className="min-h-screen flex items-center px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="px-4 py-1 bg-secondary-fixed rounded-full text-xs font-bold">
                Nexo Logística
              </span>

              <h1 className="text-6xl font-black text-primary mt-6 mb-6">
                A Precisão <span className="text-secondary">Invisível</span> do
                seu E-commerce.
              </h1>

              <p className="text-on-surface-variant mb-8 max-w-lg">
                Transformamos o frete complexo em uma experiência simples e
                confiável.
              </p>

              <div className="flex gap-4">
                <button className="bg-primary text-white px-6 py-4 rounded-lg">
                  Começar Envio
                </button>

                <Link to="/about" className="border px-6 py-4 rounded-lg">
                  Sobre
                </Link>
              </div>
            </div>

            <img
              className="rounded-xl shadow-xl w-full h-[500px] object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDhHcz_HO3O96lvHz5eeWC3-aLHmSY1FaKtPcsLjFcasa8AVQQh-MXMVRc4TYTr892jU5DvWOvl4B0bMyMbrrB7fbpO2D7L3vhbKkq2gBU94fMYv2TF-QyFvaWi0RgAzRBlIuMuP3I4fTcJVO52T3GgxuZylQdARkSurFWlGtY8bblHbOfvrW0WVL4zCRouKtPgKe7p0nP3ZZIfwFYvX70IP1wdtteEd38tjsj5u8gMXvXdcDiupQeT0CGIBuPXNuV6ygSxxyhkCc"
              alt="logistica"
            />
          </div>
        </section>

        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow">
              <span className="text-4xl font-black text-primary">99.8%</span>
              <p className="text-sm">Entregas no Prazo</p>
            </div>

            <div className="p-6 bg-primary text-white rounded-xl shadow">
              <span className="text-4xl font-black">+24h</span>
              <p className="text-sm">Rastreio em Tempo Real</p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <span className="text-4xl font-black text-primary">15k</span>
              <p className="text-sm">Lojistas Ativos</p>
            </div>
          </div>
        </section>

        <section id="servicos" className="py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-4xl font-black text-primary mb-10">Serviços</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white rounded-xl shadow">
                <h3 className="font-bold text-lg mb-2">Coleta Inteligente</h3>
                <p className="text-sm text-gray-500">
                  Coleta direto na sua porta com agendamento dinâmico.
                </p>
              </div>

              <div className="p-6 bg-primary text-white rounded-xl shadow">
                <h3 className="font-bold text-lg mb-2">Fretamento</h3>
                <p className="text-sm">Rotas otimizadas com IA.</p>
              </div>

              <div className="p-6 bg-secondary-container rounded-xl shadow">
                <h3 className="font-bold text-lg mb-2">Estoque</h3>
                <p className="text-sm">Armazenamento seguro em hubs urbanos.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-3xl font-black mb-6">FAQ</h2>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                Como funciona o agendamento?
              </div>
              <div className="p-4 border rounded-lg">
                Existe mínimo de envios?
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t text-center">
        <p>© 2026 Nexo Logística</p>

        <div className="flex justify-center gap-6 mt-4">
          <Link to="/support">Suporte</Link>
          <Link to="/about">Sobre</Link>
        </div>
      </footer>
    </div>
  );
}

export default App;
