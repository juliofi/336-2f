import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: 'view-dashboard',
      title: 'Ver Dashboard',
      description: 'Visualize estatísticas e informações gerais',
      route: '/dashboard/view'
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
    }
  ];

  const handleOptionClick = (route: string) => {
    navigate(route);
  };

  return (
    <Layout>
      <div className="dashboard-main">
        <h2>Escolha uma opção</h2>
        <div className="dashboard-options">
          {options.map((option) => (
            <div
              key={option.id}
              className="dashboard-card"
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

export default Dashboard;
