// Componente simples de rodapé — exibido em todas as páginas do dashboard
export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-center py-3 w-full">
      {/* getFullYear() pega o ano atual automaticamente */}
      <p className="text-gray-500 text-xs">
        GestFinance © {new Date().getFullYear()} — Gestão Financeira
      </p>
    </footer>
  );
}
