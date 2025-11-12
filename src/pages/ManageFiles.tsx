import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFolder } from 'react-icons/fa';
import { HiDotsVertical } from 'react-icons/hi';
import Layout from '../components/Layout';
import './ManageFiles.css';

interface Folder {
  id: string;
  name: string;
}

const ManageFiles = () => {
  const navigate = useNavigate();
  const [folders, setFolders] = useState<Folder[]>([]);
  const [newFolderName, setNewFolderName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const STORAGE_KEY = 'files_folders';

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setFolders(JSON.parse(saved));
    }
  }, []);

  const saveFolders = (newFolders: Folder[]) => {
    setFolders(newFolders);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newFolders));
  };

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      const newFolder: Folder = {
        id: Date.now().toString(),
        name: newFolderName.trim()
      };
      const updated = [...folders, newFolder];
      saveFolders(updated);
      setNewFolderName('');
    }
  };

  const handleDeleteFolder = (id: string) => {
    const updated = folders.filter(f => f.id !== id);
    saveFolders(updated);
    setOpenMenuId(null);
  };

  const handleStartEdit = (folder: Folder) => {
    setEditingId(folder.id);
    setEditName(folder.name);
    setOpenMenuId(null);
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editingId) {
      const updated = folders.map(f =>
        f.id === editingId ? { ...f, name: editName.trim() } : f
      );
      saveFolders(updated);
      setEditingId(null);
      setEditName('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const toggleMenu = (id: string) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.folder-menu-container')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <Layout>
      <div className="manage-files">
        <button onClick={handleBack} className="back-button">
          ← Voltar
        </button>
        <h2>Gerenciar Arquivos</h2>
        <p>Faça upload e gerencie pastas de arquivos.</p>

        <div className="add-folder-container">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
            placeholder="Nome da pasta"
            className="folder-input"
          />
          <button onClick={handleAddFolder} className="add-button">
            Adicionar
          </button>
        </div>

        <div className="folders-grid">
          {folders.map((folder) => (
            <div key={folder.id} className="folder-card">
              {editingId === folder.id ? (
                <div className="folder-edit">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleSaveEdit();
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                    className="folder-edit-input"
                    autoFocus
                  />
                  <div className="folder-edit-buttons">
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
                  <FaFolder className="folder-icon" />
                  <span className="folder-name">{folder.name}</span>
                  <div className="folder-menu-container">
                    <button
                      onClick={() => toggleMenu(folder.id)}
                      className="folder-menu-button"
                    >
                      <HiDotsVertical />
                    </button>
                    {openMenuId === folder.id && (
                      <div className="folder-menu">
                        <button
                          onClick={() => handleStartEdit(folder)}
                          className="menu-item"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteFolder(folder.id)}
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

        {folders.length === 0 && (
          <div className="empty-state">
            <FaFolder className="empty-icon" />
            <p>Nenhuma pasta de arquivos criada ainda</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ManageFiles;
