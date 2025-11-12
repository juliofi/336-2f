import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout-container">
      <div className="layout-header">
        <h1>Painel Administrativo</h1>
        <button onClick={handleLogout} className="logout-button">
          Sair
        </button>
      </div>
      <div className="layout-content">
        {children}
      </div>
    </div>
  );
};

export default Layout;

