
import { useState } from 'react';

// Hook para controlar navegacao interna
export function useNavigation() {
  const [paginaAtiva, setPaginaAtiva] = useState('dashboard');
  return { paginaAtiva, setPaginaAtiva };
}
