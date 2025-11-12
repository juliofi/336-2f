import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import './ViewDashboard.css';

const ViewDashboard = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <Layout>
      <div className="view-dashboard">
        <button onClick={handleBack} className="back-button">
          ← Voltar
        </button>
        <h2>Dashboard</h2>
        <p>Visualize estatísticas e informações gerais do sistema.</p>
        <div className="dashboard-placeholder">
          <p>Conteúdo do dashboard será exibido aqui</p>
        </div>
      </div>
    </Layout>
  );
};

export default ViewDashboard;

