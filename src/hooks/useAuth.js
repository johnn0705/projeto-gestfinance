
import { useState } from 'react';

// Hook responsavel pela autenticacao
export function useAuth() {
  const [logado, setLogado] = useState(
    () => localStorage.getItem('logado') === 'true'
  );

  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  function login() {
    localStorage.setItem('logado', 'true');
    setLogado(true);
  }

  function logout() {
    localStorage.removeItem('logado');
    setLogado(false);
  }

  return { logado, login, logout, mostrarCadastro, setMostrarCadastro };
}
