import errorImage from "../assets/404.jpg";
import { Home } from "lucide-react";

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative"
      style={{
        backgroundImage: `url(${errorImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-2xl w-full text-center">
        <h2 className="text-3xl font-semibold text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] mb-4">
          Página não encontrada
        </h2>
        <p className="text-lg text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] mb-8 max-w-md mx-auto">
          Ops! Parece que você se perdeu. A página que você está procurando não existe ou foi movida para outro lugar.
        </p>

        {/* Botão de retorno */}
        <button
          onClick={() => window.location.href = '/'}
          className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <Home className="w-5 h-5" />
          Voltar para a página inicial
        </button>

        {/* Links úteis */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-sm text-gray-500 mb-4">Você também pode tentar:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="/" className="text-red-500 hover:text-red-600 underline">
              Página inicial
            </a>
            <span className="text-gray-400">•</span>
            <a href="/contato" className="text-red-500 hover:text-red-600 underline">
              Contato
            </a>
            <span className="text-gray-400">•</span>
            <a href="/ajuda" className="text-red-500 hover:text-red-600 underline">
              Ajuda
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}