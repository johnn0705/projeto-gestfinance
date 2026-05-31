
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Contas from "./components/Contas";
import Login from "./components/Login";
import Cadastro from "./components/Cadastro";
import Footer from "./components/Footer";
import { useNavigation } from "./hooks/useNavigation";
import { useAuth } from "./hooks/useAuth";
import { useFinance } from "./hooks/useFinance";

export default function App() {
  const { logado, login, logout, mostrarCadastro, setMostrarCadastro } = useAuth();
  const { paginaAtiva, setPaginaAtiva } = useNavigation();
  const { receber, setReceber, pagar, setPagar } = useFinance();

  if (!logado) {
    return mostrarCadastro
      ? <Cadastro onVoltar={() => setMostrarCadastro(false)} />
      : <Login onLogin={login} onCadastro={() => setMostrarCadastro(true)} />;
  }

  return (
    <div className='flex min-h-screen bg-gray-950'>
      <Sidebar paginaAtiva={paginaAtiva} setPaginaAtiva={setPaginaAtiva} />
      <div className='flex-1 flex flex-col'>
        <Header paginaAtiva={paginaAtiva} onLogout={logout} />
        <main className='flex-1'>
          {paginaAtiva === 'dashboard' && <Dashboard receber={receber} pagar={pagar} />}
          {paginaAtiva === 'receber' && <Contas tipo='receber' lista={receber} setLista={setReceber} />}
          {paginaAtiva === 'pagar' && <Contas tipo='pagar' lista={pagar} setLista={setPagar} />}
        </main>
        <Footer />
      </div>
    </div>
  );
}
