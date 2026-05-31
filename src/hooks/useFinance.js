
import { useState, useEffect } from 'react';

// Hook responsavel pelas contas financeiras
export function useFinance() {
  const [receber, setReceber] = useState(
    () => JSON.parse(localStorage.getItem('receber') || '[]')
  );

  const [pagar, setPagar] = useState(
    () => JSON.parse(localStorage.getItem('pagar') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('receber', JSON.stringify(receber));
  }, [receber]);

  useEffect(() => {
    localStorage.setItem('pagar', JSON.stringify(pagar));
  }, [pagar]);

  return { receber, setReceber, pagar, setPagar };
}
