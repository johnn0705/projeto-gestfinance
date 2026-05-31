import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";

// Recebe as listas de receber e pagar para calcular os totais reais
export default function Dashboard({ receber, pagar }) {
  // Soma todos os valores da lista de contas a receber
  // reduce percorre o array acumulando os valores
  const totalReceber = receber.reduce(
    (acc, item) => acc + parseFloat(item.valor || 0),
    0,
  );

  // Soma todos os valores da lista de contas a pagar
  const totalPagar = pagar.reduce(
    (acc, item) => acc + parseFloat(item.valor || 0),
    0,
  );

  // Saldo é a diferença entre o que vai entrar e o que vai sair
  const saldo = totalReceber - totalPagar;

  // Formata o número para o padrão brasileiro de moeda (R$ 1.000,00)
  function formatar(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  // Array com os dados de cada card — facilita a renderização dinâmica
  const cards = [
    {
      titulo: "Saldo Total",
      valor: formatar(saldo),
      icone: <DollarSign size={20} />,
      // Cor muda dependendo se o saldo é positivo ou negativo
      cor: saldo >= 0 ? "text-emerald-400" : "text-red-400",
      fundo: saldo >= 0 ? "bg-emerald-900/30" : "bg-red-900/30",
    },
    {
      titulo: "A Receber",
      valor: formatar(totalReceber),
      icone: <TrendingUp size={20} />,
      cor: "text-blue-400",
      fundo: "bg-blue-900/30",
    },
    {
      titulo: "A Pagar",
      valor: formatar(totalPagar),
      icone: <TrendingDown size={20} />,
      cor: "text-red-400",
      fundo: "bg-red-900/30",
    },
  ];

  return (
    <div className="p-4 md:p-6">
      <p className="text-white text-sm md:text-base mb-4">
        Veja um resumo das suas finanças
      </p>
      {/* Grid responsivo — 1 coluna no mobile, 2 no tablet, 3 no desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Percorre o array de cards e renderiza um card para cada item */}
        {cards.map((card) => (
          <div
            key={card.titulo}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4 md:p-5"
          >
            <div
              className={`inline-flex p-2 rounded-lg ${card.fundo} ${card.cor} mb-3`}
            >
              {card.icone}
            </div>
            <p className="text-white text-sm">{card.titulo}</p>
            <p className={`text-lg md:text-xl font-bold mt-1 ${card.cor}`}>
              {card.valor}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
