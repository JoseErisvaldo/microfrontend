import { Link } from "react-router";

function Login() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-6xl grid md:grid-cols-2 bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl shadow-primary-container/5 min-h-[700px]">
          <div className="hidden md:flex flex-col justify-between p-12 bg-primary-container relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9LMKFD2lrbT8hoaLCSsrjlnfjDxC8KQZMzfpKnyBQHLEVbPNxFeiGq_pt0E0OlP-Hs3jQHEl0NJfdhA6y7whSGmdlKEVm_l3PPRIbTPrB0Y4p0nyPYncpnSHT94yWVk2dmke9bEVRnuUyg_tb2wCSjW_6oWspEGdnT5djqMYNISBs50UMho6YjO9lnL5RyTughj8RpjHpBkZ-KwqBWIhpjdeM7A_kg-z_LHzT0ZPJtILIrrjIRX_s6q4oSo4g6I2ajULUqtrvoXs"
                alt="background"
              />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-12">
                <span className="text-2xl font-extrabold text-white">
                  <Link to="/" className="flex items-center gap-2">
                    LogisticsPro
                  </Link>
                </span>
              </div>

              <h1 className="text-5xl font-bold text-white mb-6">
                A Precisão <br />
                <span className="text-secondary-container">Invisível</span> na
                sua Logística.
              </h1>

              <p className="text-on-primary-container text-lg max-w-md">
                Transforme a complexidade do frete em uma jornada fluida e
                confiável.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-16 lg:p-24">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-primary mb-2">
                Bem-vindo de volta
              </h2>
              <p className="text-on-surface-variant">
                Acesse sua conta Nexo Logística
              </p>
            </div>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  E-mail
                </label>
                <input
                  className="w-full p-4 rounded-lg bg-surface-container-high"
                  type="email"
                  placeholder="nome@empresa.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Senha
                </label>
                <input
                  className="w-full p-4 rounded-lg bg-surface-container-high"
                  type="password"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Mantenha-me conectado</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-white rounded-lg"
              >
                Acessar Plataforma
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm mb-4">Não possui uma conta?</p>
              <button className="w-full py-3 bg-secondary-container rounded-lg">
                Criar uma nova conta
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
