import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Recebe onVoltar para retornar à tela de login após cadastro
export default function Cadastro({ onVoltar }) {
  // Estados para cada campo do formulário
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");

  // Controla visibilidade da senha
  const [mostrarSenha, setMostrarSenha] = useState(false);

  // Função chamada ao clicar em Cadastrar
  function cadastrar() {
    // Valida se todos os campos foram preenchidos
    if (!nome || !email || !senha || !confirmar)
      return alert("Preencha todos os campos!");

    // Valida se as senhas coincidem
    if (senha !== confirmar) return alert("As senhas não coincidem!");

    // Salva os dados do usuário no localStorage
    localStorage.setItem("usuario", JSON.stringify({ nome, email, senha }));
    alert("Conta criada com sucesso!");

    // Volta para a tela de login
    onVoltar();
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm">
        <h1 className="text-white text-2xl font-bold mb-1">Criar conta</h1>
        <p className="text-gray-400 text-sm mb-6">Preencha os dados abaixo</p>

        {/* Campo nome */}
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white text-sm mb-4 outline-none focus:border-emerald-500"
        />

        {/* Campo email */}
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white text-sm mb-4 outline-none focus:border-emerald-500"
        />

        {/* Campo senha com botão de mostrar/ocultar */}
        <div className="relative mb-4">
          <input
            type={mostrarSenha ? "text" : "password"}
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 pr-10 text-white text-sm outline-none focus:border-emerald-500"
          />
          <button
            onClick={() => setMostrarSenha(!mostrarSenha)}
            className="absolute right-3 top-3 text-gray-400"
          >
            {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Campo confirmar senha */}
        <input
          type="password"
          placeholder="Confirmar senha"
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white text-sm mb-6 outline-none focus:border-emerald-500"
        />

        <button
          onClick={cadastrar}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-lg mb-3 transition-colors"
        >
          Cadastrar
        </button>

        {/* Botão para voltar ao login sem cadastrar */}
        <button
          onClick={onVoltar}
          className="w-full text-gray-400 hover:text-white text-sm transition-colors"
        >
          Já tenho conta
        </button>
      </div>
    </div>
  );
}
