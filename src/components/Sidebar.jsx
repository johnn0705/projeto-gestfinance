import {
  LayoutDashboard,
  ArrowDownCircle,
  ArrowUpCircle,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar({ paginaAtiva, setPaginaAtiva }) {
  const [aberto, setAberto] = useState(false);

  const paginas = [
    { id: "dashboard", nome: "Início", icone: <LayoutDashboard size={18} /> },
    { id: "receber", nome: "A Receber", icone: <ArrowDownCircle size={18} /> },
    { id: "pagar", nome: "A Pagar", icone: <ArrowUpCircle size={18} /> },
  ];

  return (
    <>
      <button
        onClick={() => setAberto(true)}
        className="md:hidden fixed top-3 left-4 z-50 bg-gray-800 hover:bg-gray-700 p-2 rounded-lg border border-gray-700 transition-colors"
      >
        <Menu size={20} className="text-white" />
      </button>

      {aberto && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setAberto(false)}
        />
      )}

      <aside
        className={`
        fixed md:sticky top-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800
        h-screen flex flex-col transition-transform duration-300 ease-in-out
        ${aberto ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-800">
          <h1 className="text-white font-bold text-2xl">Gestfinance</h1>
          <button
            onClick={() => setAberto(false)}
            className="md:hidden text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-4 flex-1">
          {paginas.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setPaginaAtiva(p.id);
                setAberto(false);
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors w-full text-left
                ${
                  paginaAtiva === p.id
                    ? "bg-emerald-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
            >
              {p.icone}
              {p.nome}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
