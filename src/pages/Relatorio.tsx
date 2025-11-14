import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import './Relatorio.css';

const Relatorio = () => {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const getMonthsList = () => {
    const months = [];
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    // Gera os últimos 12 meses
    for (let i = 11; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - i, 1);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const monthName = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
      months.push({
        value: `${year}-${month}`,
        label: monthName.charAt(0).toUpperCase() + monthName.slice(1)
      });
    }
    
    return months;
  };

  const handleBack = () => {
    navigate('/admin');
  };

  const handleGenerateReport = () => {
    // Função será implementada futuramente
    console.log('Gerar relatório para o mês:', selectedMonth);
    alert('Funcionalidade de geração de relatório será implementada em breve!');
  };

  return (
    <Layout>
      <div className="relatorio-main">
        <button onClick={handleBack} className="back-button">
          ← Voltar
        </button>
        <h2>Gerar Relatório</h2>
        <p>Selecione o mês para gerar o relatório com as informações do sistema.</p>

        <div className="relatorio-form">
          <div className="form-group">
            <label htmlFor="month-select">Selecione o mês:</label>
            <select
              id="month-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="month-select"
            >
              {getMonthsList().map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleGenerateReport} className="generate-button">
            Gerar Relatório
          </button>
        </div>

        <div className="relatorio-preview">
          <h3>Pré-visualização</h3>
          <p className="preview-text">
            O relatório será gerado para o mês de <strong>{getMonthsList().find(m => m.value === selectedMonth)?.label}</strong>
          </p>
          <div className="preview-placeholder">
            <p>O relatório será exibido aqui após a geração.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Relatorio;



