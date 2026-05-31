import { useState, useEffect } from "react";
import { Trash2, Pencil, Search } from "lucide-react";

// tipo = "receber" ou "pagar" — define o comportamento e cor do componente
// lista e setLista vêm do App.jsx para compartilhar os dados com o Dashboard
export default function Contas({ tipo, lista, setLista }) {
  // Estado do campo descrição do formulário
  const [descricao, setDescricao] = useState("");

  // Estado do campo valor do formulário
  const [valor, setValor] = useState("");

  // Guarda o id do item sendo editado — null significa que não há edição ativa
  const [editando, setEditando] = useState(null);

  // Estado do campo de busca
  const [busca, setBusca] = useState("");

  // useEffect salva a lista no localStorage sempre que ela for atualizada
  // Isso garante que os dados persistem após recarregar a página
  useEffect(() => {
    localStorage.setItem(tipo, JSON.stringify(lista));
  }, [lista, tipo]);

  // Função responsável por salvar — serve tanto para criar quanto para editar
  function salvar() {
    // Validação — não permite salvar com campos vazios
    if (!descricao || !valor) return alert("Preencha todos os campos!");

    if (editando) {
      // UPDATE — atualiza o item cujo id bate com o que está sendo editado
      setLista(
        lista.map((c) =>
          c.id === editando ? { id: c.id, descricao, valor } : c,
        ),
      );
      // Limpa o modo de edição
      setEditando(null);
    } else {
      // CREATE — adiciona novo item com id único baseado no timestamp atual
      setLista([...lista, { id: Date.now(), descricao, valor }]);
    }

    // Limpa os campos do formulário após salvar
    setDescricao("");
    setValor("");
  }

  // READ com filtro — filtra a lista em tempo real conforme o usuário digita
  // toLowerCase garante que a busca não diferencia maiúsculas de minúsculas
  const resultado = lista.filter((c) =>
    c.descricao.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <div className="p-4 md:p-6">
      {/* Formulário de criação e edição */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-2 text-white text-sm outline-none focus:border-emerald-500"
        />
        <input
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          className="w-full sm:w-32 bg-gray-800 border border-gray-700 rounded-lg p-2 text-white text-sm outline-none focus:border-emerald-500"
        />
        {/* Texto do botão muda dependendo se está editando ou criando */}
        <button
          onClick={salvar}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm transition-colors"
        >
          {editando ? "Salvar" : "Adicionar"}
        </button>
      </div>

      {/* Campo de busca em tempo real */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3 top-2.5 text-gray-500" />
        <input
          placeholder="Buscar..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 pl-8 text-white text-sm outline-none focus:border-emerald-500"
        />
      </div>

      {/* Renderiza a lista filtrada — cada item tem editar e deletar */}
      {resultado.map((item) => (
        <div
          key={item.id}
          className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2"
        >
          <div>
            <p className="text-white text-sm">{item.descricao}</p>
            {/* Cor do valor muda de acordo com o tipo (receber = verde, pagar = vermelho) */}
            <p
              className={`text-sm font-bold ${tipo === "receber" ? "text-emerald-400" : "text-red-400"}`}
            >
              R$ {item.valor}
            </p>
          </div>
          <div className="flex gap-2">
            {/* Botão editar — preenche o formulário com os dados do item */}
            <button
              onClick={() => {
                setEditando(item.id);
                setDescricao(item.descricao);
                setValor(item.valor);
              }}
              className="text-gray-400 hover:text-white"
            >
              <Pencil size={16} />
            </button>

            {/* DELETE — remove o item após confirmação do usuário */}
            <button
              onClick={() => {
                if (confirm("Quer mesmo remover?"))
                  setLista(lista.filter((c) => c.id !== item.id));
              }}
              className="text-gray-400 hover:text-red-400"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}

      {/* Mensagem exibida quando nenhum item é encontrado na busca */}
      {resultado.length === 0 && (
        <p className="text-white text-sm">Nenhum item encontrado.</p>
      )}
    </div>
  );
}
