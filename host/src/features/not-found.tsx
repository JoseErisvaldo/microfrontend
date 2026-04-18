function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Navbar (opcional: pode vir do shared) */}
      <header className="w-full px-8 py-4 flex justify-between items-center">
        <span className="text-xl font-black text-primary">LogiPrecise</span>
      </header>

      {/* Conteúdo */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="bg-primary-container rounded-xl p-10">
              <span className="text-8xl font-black text-secondary">404</span>
            </div>
          </div>

          {/* Texto */}
          <div className="space-y-6 text-center lg:text-left">
            <span className="text-xs font-bold uppercase text-secondary">
              Erro de Rota
            </span>

            <h1 className="text-5xl font-black text-primary">
              Oops! Caminho não encontrado
            </h1>

            <p className="text-slate-500 max-w-md mx-auto lg:mx-0">
              Parece que esta página não existe ou foi movida. Não se preocupe,
              você pode voltar para o início.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="/"
                className="px-6 py-3 bg-secondary text-white font-bold rounded-lg"
              >
                Voltar para o Início
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer simples */}
      <footer className="py-6 text-center text-xs text-gray-400">
        © 2026 Logística Editorial
      </footer>
    </div>
  );
}

export default NotFound;
