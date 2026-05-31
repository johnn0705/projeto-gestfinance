import { User, LogOut } from "lucide-react";

// Recebe a página ativa para exibir o título correto e onLogout para deslogar
export default function Header({ paginaAtiva, onLogout }) {
  // Mapeia o id da página para um nome legível exibido no header
  const nomes = {
    dashboard: "Início",
    receber: "Contas a Receber",
    pagar: "Contas a Pagar",
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800 flex items-center justify-between px-4 py-3 md:px-6">
      {/* Espaço reservado no mobile para não sobrepor o botão do menu da Sidebar */}
      <div className="w-8 md:hidden"></div>

      {/* Título da página atual — atualiza automaticamente conforme a navegação */}
      <h2 className="text-white font-semibold text-lg md:text-xl">
        {nomes[paginaAtiva]}
      </h2>

      <div className="flex items-center gap-3 text-white text-sm">
        <User size={18} />
        <span className="hidden sm:inline">Usuário</span>

        {/* Botão de logout — chama a função do App que limpa o localStorage */}
        <button
          onClick={onLogout}
          className="text-gray-400 hover:text-red-400 transition-colors"
          title="Sair"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
