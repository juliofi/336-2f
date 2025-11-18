import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFolder } from 'react-icons/fa';
import { HiDotsVertical } from 'react-icons/hi';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Layout from '../components/Layout';
import './Dashboard.css';

interface Category {
  id: string;
  name: string;
}

interface DashboardData {
  donations: {
    total: number;
    faithful: number;
    members: number;
  };
  users: {
    total: number;
    faithful: number;
    members: number;
  };
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const STORAGE_KEY = 'dashboard_categories';

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setCategories(JSON.parse(saved));
    }
  }, []);

  const saveCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCategories));
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory: Category = {
        id: Date.now().toString(),
        name: newCategoryName.trim()
      };
      const updated = [...categories, newCategory];
      saveCategories(updated);
      setNewCategoryName('');
    }
  };

  const handleDeleteCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    saveCategories(updated);
    setOpenMenuId(null);
    // Se a categoria deletada estava selecionada, limpa a seleção
    if (selectedCategoryId === id) {
      setSelectedCategoryId(null);
    }
  };

  const handleStartEdit = (category: Category) => {
    setEditingId(category.id);
    setEditName(category.name);
    setOpenMenuId(null);
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editingId) {
      const updated = categories.map(c =>
        c.id === editingId ? { ...c, name: editName.trim() } : c
      );
      saveCategories(updated);
      setEditingId(null);
      setEditName('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const toggleMenu = (id: string) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.category-menu-container')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleBack = () => {
    navigate('/admin');
  };

  const handleCategoryClick = (categoryId: string, e: React.MouseEvent) => {
    // Não selecionar se estiver clicando no menu ou se estiver editando
    if ((e.target as Element).closest('.category-menu-container') || editingId) {
      return;
    }
    
    // Toggle: se já está selecionada, deseleciona; senão, seleciona
    setSelectedCategoryId(selectedCategoryId === categoryId ? null : categoryId);
  };

  const getSelectedCategory = () => {
    return categories.find(c => c.id === selectedCategoryId);
  };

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

  // Dados mocados baseados no mês selecionado
  const dashboardData: DashboardData = useMemo(() => {
    // Simula variação de dados baseado no mês
    const monthHash = selectedMonth.split('-').join('');
    const seed = parseInt(monthHash) % 100;
    
    const donationsTotal = 15000 + (seed * 50);
    const donationsFaithfulPercent = 0.4 + (seed % 20) / 100;
    const donationsFaithful = Math.floor(donationsTotal * donationsFaithfulPercent);
    const donationsMembers = donationsTotal - donationsFaithful;
    
    const usersTotal = 250 + (seed % 50);
    const usersFaithfulPercent = 0.55 + (seed % 15) / 100;
    const usersFaithful = Math.floor(usersTotal * usersFaithfulPercent);
    const usersMembers = usersTotal - usersFaithful;
    
    return {
      donations: {
        total: donationsTotal,
        faithful: donationsFaithful,
        members: donationsMembers
      },
      users: {
        total: usersTotal,
        faithful: usersFaithful,
        members: usersMembers
      }
    };
  }, [selectedMonth]);

  // Dados para gráfico de doações
  const donationsChartData = useMemo(() => [
    { name: 'Fiéis', value: dashboardData.donations.faithful },
    { name: 'Membros', value: dashboardData.donations.members }
  ], [dashboardData.donations]);

  // Dados para gráfico de usuários
  const usersChartData = useMemo(() => [
    { name: 'Fiéis', value: dashboardData.users.faithful },
    { name: 'Membros', value: dashboardData.users.members }
  ], [dashboardData.users]);

  const COLORS = ['#646cff', '#4CAF50'];

  return (
    <Layout>
      <div className="dashboard-main">
        <button onClick={handleBack} className="back-button">
          ← Voltar
        </button>
        <h2>Gerenciar Categorias</h2>
        <p>Crie, edite e remova categorias para organizar seu dashboard.</p>

        <div className="add-category-container">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
            placeholder="Nome da categoria"
            className="category-input"
          />
          <button onClick={handleAddCategory} className="add-button">
            Adicionar
          </button>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div 
              key={category.id} 
              className={`category-card ${selectedCategoryId === category.id ? 'selected' : ''} ${editingId === category.id ? 'editing' : ''}`}
              onClick={(e) => handleCategoryClick(category.id, e)}
            >
              {editingId === category.id ? (
                <div className="category-edit">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleSaveEdit();
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                    className="category-edit-input"
                    autoFocus
                  />
                  <div className="category-edit-buttons">
                    <button onClick={handleSaveEdit} className="save-button">
                      Salvar
                    </button>
                    <button onClick={handleCancelEdit} className="cancel-button">
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <FaFolder className="category-icon" />
                  <span className="category-name">{category.name}</span>
                  <div className="category-menu-container">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMenu(category.id);
                      }}
                      className="category-menu-button"
                    >
                      <HiDotsVertical />
                    </button>
                    {openMenuId === category.id && (
                      <div className="category-menu" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleStartEdit(category)}
                          className="menu-item"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="menu-item delete"
                        >
                          Apagar
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <div className="empty-state">
            <FaFolder className="empty-icon" />
            <p>Nenhuma categoria criada ainda</p>
          </div>
        )}

        {selectedCategoryId && getSelectedCategory() && (
          <div className="category-dashboard">
            <div className="dashboard-header">
              <h3>Dashboard - {getSelectedCategory()?.name}</h3>
              <div className="month-selector">
                <label htmlFor="month-select">Mês:</label>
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
            </div>
            <div className="dashboard-content">
              {/* Primeira linha: Doações */}
              <div className="dashboard-row">
                <div className="dashboard-stat-card">
                  <h4>Doações (Dízimos)</h4>
                  <div className="stat-value">
                    R$ {dashboardData.donations.total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="stat-details">
                    <span className="stat-item">
                      <span className="stat-label">Fiéis:</span>
                      <span className="stat-amount">R$ {dashboardData.donations.faithful.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </span>
                    <span className="stat-item">
                      <span className="stat-label">Membros:</span>
                      <span className="stat-amount">R$ {dashboardData.donations.members.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </span>
                  </div>
                </div>
                <div className="dashboard-chart-card">
                  <h4>Distribuição de Doações</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={donationsChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {donationsChartData.map((_entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Segunda linha: Usuários */}
              <div className="dashboard-row">
                <div className="dashboard-stat-card">
                  <h4>Usuários</h4>
                  <div className="stat-value">
                    {dashboardData.users.total}
                  </div>
                  <div className="stat-details">
                    <span className="stat-item">
                      <span className="stat-label">Fiéis:</span>
                      <span className="stat-amount">{dashboardData.users.faithful}</span>
                    </span>
                    <span className="stat-item">
                      <span className="stat-label">Membros:</span>
                      <span className="stat-amount">{dashboardData.users.members}</span>
                    </span>
                  </div>
                </div>
                <div className="dashboard-chart-card">
                  <h4>Distribuição de Usuários</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={usersChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {usersChartData.map((_entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
