import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiDotsVertical } from 'react-icons/hi';
import Layout from '../components/Layout';
import './Users.css';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Role {
  id: string;
  name: string;
  permissions: string[];
}

const PERMISSIONS = [
  'Visualizar Dashboard',
  'Gerenciar Notícias',
  'Gerenciar Arquivos',
  'Gerar Relatórios',
  'Gerenciar Usuários',
  'Gerenciar Categorias'
];

// Dados mocados de usuários
const MOCK_USERS: User[] = [
  { id: '1', name: 'João Silva', email: 'joao.silva@email.com', role: 'fiel' },
  { id: '2', name: 'Maria Santos', email: 'maria.santos@email.com', role: 'membro' },
  { id: '3', name: 'Pedro Oliveira', email: 'pedro.oliveira@email.com', role: 'fiel' },
  { id: '4', name: 'Ana Costa', email: 'ana.costa@email.com', role: 'membro' },
  { id: '5', name: 'Carlos Ferreira', email: 'carlos.ferreira@email.com', role: 'fiel' },
  { id: '6', name: 'Juliana Alves', email: 'juliana.alves@email.com', role: 'membro' },
  { id: '7', name: 'Roberto Lima', email: 'roberto.lima@email.com', role: 'fiel' },
  { id: '8', name: 'Fernanda Rocha', email: 'fernanda.rocha@email.com', role: 'membro' },
  { id: '9', name: 'Lucas Martins', email: 'lucas.martins@email.com', role: 'fiel' },
  { id: '10', name: 'Patricia Souza', email: 'patricia.souza@email.com', role: 'membro' }
];

const Users = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [roles, setRoles] = useState<Role[]>([]);
  const [newRoleName, setNewRoleName] = useState('');
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [editRoleName, setEditRoleName] = useState('');
  const [editRolePermissions, setEditRolePermissions] = useState<string[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [showRoleForm, setShowRoleForm] = useState(false);

  const STORAGE_KEY_ROLES = 'users_roles';

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ROLES);
    if (saved) {
      setRoles(JSON.parse(saved));
    } else {
      // Cargos padrão
      const defaultRoles: Role[] = [
        { id: 'fiel', name: 'Fiel', permissions: ['Visualizar Dashboard'] },
        { id: 'membro', name: 'Membro', permissions: ['Visualizar Dashboard', 'Gerenciar Notícias', 'Gerenciar Arquivos'] }
      ];
      setRoles(defaultRoles);
      localStorage.setItem(STORAGE_KEY_ROLES, JSON.stringify(defaultRoles));
    }
  }, []);

  const saveRoles = (newRoles: Role[]) => {
    setRoles(newRoles);
    localStorage.setItem(STORAGE_KEY_ROLES, JSON.stringify(newRoles));
  };

  const handleAddRole = () => {
    if (newRoleName.trim()) {
      const newRole: Role = {
        id: Date.now().toString(),
        name: newRoleName.trim(),
        permissions: []
      };
      const updated = [...roles, newRole];
      saveRoles(updated);
      setNewRoleName('');
    }
  };

  const handleDeleteRole = (id: string) => {
    // Não permitir deletar cargos que estão sendo usados
    const roleInUse = users.some(u => u.role === id);
    if (roleInUse) {
      alert('Não é possível deletar um cargo que está sendo usado por usuários!');
      return;
    }
    
    const updated = roles.filter(r => r.id !== id);
    saveRoles(updated);
    setOpenMenuId(null);
  };

  const handleStartEditRole = (role: Role) => {
    setEditingRoleId(role.id);
    setEditRoleName(role.name);
    setEditRolePermissions([...role.permissions]);
    setOpenMenuId(null);
    setShowRoleForm(true);
    // Scroll para o formulário
    setTimeout(() => {
      const form = document.querySelector('.role-form');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);
  };

  const handleSaveEditRole = () => {
    if (editRoleName.trim() && editingRoleId) {
      const updated = roles.map(r =>
        r.id === editingRoleId 
          ? { ...r, name: editRoleName.trim(), permissions: editRolePermissions }
          : r
      );
      saveRoles(updated);
      setEditingRoleId(null);
      setEditRoleName('');
      setEditRolePermissions([]);
      setShowRoleForm(false);
    }
  };

  const handleCancelEditRole = () => {
    setEditingRoleId(null);
    setEditRoleName('');
    setEditRolePermissions([]);
    setShowRoleForm(false);
  };

  const togglePermission = (permission: string) => {
    if (editRolePermissions.includes(permission)) {
      setEditRolePermissions(editRolePermissions.filter(p => p !== permission));
    } else {
      setEditRolePermissions([...editRolePermissions, permission]);
    }
  };

  const handleChangeUserRole = (userId: string, newRoleId: string) => {
    const updated = users.map(u =>
      u.id === userId ? { ...u, role: newRoleId } : u
    );
    setUsers(updated);
    setSelectedUserId(null);
  };

  const toggleMenu = (id: string) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.role-menu-container')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleBack = () => {
    navigate('/admin');
  };

  const getRoleName = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    return role ? role.name : roleId;
  };

  return (
    <Layout>
      <div className="users-main">
        <button onClick={handleBack} className="back-button">
          ← Voltar
        </button>
        <h2>Gerenciar Usuários</h2>
        <p>Gerencie usuários e seus cargos no sistema.</p>

        {/* CRUD de Cargos */}
        <div className="roles-section">
          <div className="section-header">
            <h3>Cargos</h3>
            <button 
              onClick={() => {
                if (showRoleForm && !editingRoleId) {
                  setShowRoleForm(false);
                } else if (showRoleForm && editingRoleId) {
                  handleCancelEditRole();
                } else {
                  setShowRoleForm(true);
                  setEditingRoleId(null);
                  setEditRoleName('');
                  setEditRolePermissions([]);
                }
              }}
              className="add-role-button"
            >
              {showRoleForm && !editingRoleId ? 'Cancelar' : '+ Novo Cargo'}
            </button>
          </div>

          {showRoleForm && !editingRoleId && (
            <div className="role-form">
              <div className="form-row">
                <input
                  type="text"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddRole()}
                  placeholder="Nome do cargo"
                  className="role-input"
                />
                <button onClick={handleAddRole} className="add-button">
                  Adicionar
                </button>
              </div>
            </div>
          )}

          {showRoleForm && editingRoleId && (
            <div className="role-form">
              <div className="form-row">
                <input
                  type="text"
                  value={editRoleName}
                  onChange={(e) => setEditRoleName(e.target.value)}
                  placeholder="Nome do cargo"
                  className="role-input"
                />
                <button onClick={handleSaveEditRole} className="save-button">
                  Salvar
                </button>
                <button onClick={handleCancelEditRole} className="cancel-button">
                  Cancelar
                </button>
              </div>
              <div className="permissions-section">
                <h4>Permissões:</h4>
                <div className="permissions-grid">
                  {PERMISSIONS.map((permission) => (
                    <label key={permission} className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={editRolePermissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                      />
                      <span>{permission}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="roles-grid">
            {roles.map((role) => (
              <div key={role.id} className="role-card">
                <div className="role-header">
                  <h4>{role.name}</h4>
                  <div className="role-menu-container">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMenu(role.id);
                      }}
                      className="role-menu-button"
                    >
                      <HiDotsVertical />
                    </button>
                    {openMenuId === role.id && (
                      <div className="role-menu" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleStartEditRole(role)}
                          className="menu-item"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteRole(role.id)}
                          className="menu-item delete"
                        >
                          Apagar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="role-permissions">
                  <strong>Permissões:</strong>
                  {role.permissions.length > 0 ? (
                    <ul>
                      {role.permissions.map((perm) => (
                        <li key={perm}>{perm}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="no-permissions">Nenhuma permissão</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lista de Usuários */}
        <div className="users-section">
          <h3>Usuários</h3>
          <div className="users-table">
            <div className="table-header">
              <div className="table-cell">Nome</div>
              <div className="table-cell">Email</div>
              <div className="table-cell">Cargo</div>
              <div className="table-cell">Ações</div>
            </div>
            {users.map((user) => (
              <div key={user.id} className="table-row">
                <div className="table-cell">{user.name}</div>
                <div className="table-cell">{user.email}</div>
                <div className="table-cell">
                  {selectedUserId === user.id ? (
                    <select
                      value={user.role}
                      onChange={(e) => handleChangeUserRole(user.id, e.target.value)}
                      className="role-select"
                      autoFocus
                    >
                      {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="role-badge">{getRoleName(user.role)}</span>
                  )}
                </div>
                <div className="table-cell">
                  {selectedUserId === user.id ? (
                    <button
                      onClick={() => setSelectedUserId(null)}
                      className="cancel-button-small"
                    >
                      Cancelar
                    </button>
                  ) : (
                    <button
                      onClick={() => setSelectedUserId(user.id)}
                      className="edit-button"
                    >
                      Alterar Cargo
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Users;

