import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      description: 'Gerencie categorias do dashboard',
      route: '/dashboard'
    },
    {
      id: 'manage-news',
      title: 'Gerenciar Notícias',
      description: 'Crie, edite e remova notícias',
      route: '/dashboard/news'
    },
    {
      id: 'manage-files',
      title: 'Gerenciar Arquivos',
      description: 'Faça upload e gerencie arquivos',
      route: '/dashboard/files'
    },
    {
      id: 'generate-report',
      title: 'Gerar Relatório',
      description: 'Gere relatórios mensais do sistema',
      route: '/relatorio'
    },
    {
      id: 'manage-users',
      title: 'Gerenciar Usuários',
      description: 'Gerencie usuários e cargos do sistema',
      route: '/users'
    }
  ];

  const handleOptionClick = (route: string) => {
    navigate(route);
  };

  return (
    <Layout>
      <div className="admin-panel-main">
        <h2>Escolha uma opção</h2>
        <div className="admin-panel-options">
          {options.map((option) => (
            <div
              key={option.id}
              className="admin-panel-card"
              onClick={() => handleOptionClick(option.route)}
            >
              <h3>{option.title}</h3>
              <p>{option.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminPanel;


