import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Recebe duas funções via props: onLogin (ao entrar) e onCadastro (ir para cadastro)
export default function Login({ onLogin, onCadastro }) {
  // Estado para guardar o que o usuário digita nos campos
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // Controla se a senha está visível ou oculta
  const [verSenha, setVerSenha] = useState(false);

  // Função chamada ao clicar em Entrar
  function entrar() {
    // Validação básica — campos não podem estar vazios
    if (!email || !senha) {
      alert("Preencha o email e a senha!");
      return;
    }
    // Chama a função do App para registrar o login
    onLogin();
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 w-full max-w-sm">
        <h1 className="text-white text-2xl font-bold mb-1">Gestfinance</h1>
        <p className="text-gray-400 text-sm mb-6">Faça login para continuar</p>

        <label className="text-gray-300 text-sm block mb-1">Email</label>
        {/* onChange atualiza o estado a cada tecla digitada */}
        <input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white text-sm mb-4 outline-none focus:border-emerald-500 transition-colors"
        />

        <label className="text-gray-300 text-sm block mb-1">Senha</label>
        <div className="relative mb-6">
          {/* type muda entre "password" e "text" dependendo do estado verSenha */}
          <input
            type={verSenha ? "text" : "password"}
            placeholder="••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 pr-10 text-white text-sm outline-none focus:border-emerald-500 transition-colors"
          />
          {/* Botão que alterna a visibilidade da senha */}
          <button
            type="button"
            onClick={() => setVerSenha(!verSenha)}
            className="absolute right-3 top-3 text-gray-400 hover:text-white transition-colors"
          >
            {verSenha ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button
          onClick={entrar}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-lg transition-colors mb-3"
        >
          Entrar
        </button>

        {/* Botão para ir para a tela de cadastro */}
        <button
          onClick={onCadastro}
          className="w-full text-gray-400 hover:text-white text-sm transition-colors"
        >
          Não tem conta? Cadastre-se
        </button>
      </div>
    </div>
  );
}
