import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { mockMaterials } from '../data/mockData';
import { Material } from '../types';

const Materials: React.FC = () => {
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [formData, setFormData] = useState({
    id: '',
    naziv: '',
    zemlja_porekla: '',
    jedinica_mere: '',
    tarifni_broj: ''
  });

  // Check if we should open modal on page load (from Quick Actions)
  React.useEffect(() => {
    if (location.state?.openModal) {
      setShowModal(true);
      // Clear the state to prevent reopening on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const columns = [
    { key: 'id', title: 'ID', sortable: true },
    { key: 'naziv', title: 'Naziv', sortable: true },
    { key: 'zemlja_porekla', title: 'Zemlja porekla', sortable: true },
    { key: 'jedinica_mere', title: 'Jedinica mere' },
    { key: 'tarifni_broj', title: 'Tarifni broj' },
    {
      key: 'actions',
      title: 'Akcije',
      render: (value: any, row: Material) => (
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row);
            }}
            className="text-blue-600 hover:text-blue-800"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row.id);
            }}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ];

  const handleEdit = (material: Material) => {
    setEditingMaterial(material);
    setFormData({
      id: material.id,
      naziv: material.naziv,
      zemlja_porekla: material.zemlja_porekla,
      jedinica_mere: material.jedinica_mere,
      tarifni_broj: material.tarifni_broj
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      console.log('Deleting material:', id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    setShowModal(false);
    setEditingMaterial(null);
    setFormData({
      id: '',
      naziv: '',
      zemlja_porekla: '',
      jedinica_mere: '',
      tarifni_broj: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value 
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Materijali</h1>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Dodaj materijal</span>
        </button>
      </div>

      <DataTable
        data={mockMaterials}
        columns={columns}
        searchPlaceholder="Pretraži materijale..."
      />

      {/* Material Form Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-2xl">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingMaterial ? 'Izmeni materijal' : 'Dodaj novi materijal'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">ID materijala</label>
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., MAT001"
                    required
                    disabled={!!editingMaterial}
                  />
                </div>
                
                <div>
                  <label className="form-label">Naziv</label>
                  <input
                    type="text"
                    name="naziv"
                    value={formData.naziv}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label">Zemlja porekla</label>
                  <input
                    type="text"
                    name="zemlja_porekla"
                    value={formData.zemlja_porekla}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label">Jedinica mere</label>
                  <select
                    name="jedinica_mere"
                    value={formData.jedinica_mere}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="">Izaberite jedinicu</option>
                    <option value="kg">kg</option>
                    <option value="m">m</option>
                    <option value="kom">kom</option>
                    <option value="l">l</option>
                    <option value="t">t</option>
                  </select>
                </div>
                
                <div>
                  <label className="form-label">Tarifni broj</label>
                  <input
                    type="text"
                    name="tarifni_broj"
                    value={formData.tarifni_broj}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., 7208.10.00"
                    required
                  />
                </div>
              </div>
            </form>
            
            <div className="modal-footer">
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingMaterial(null);
                    setFormData({
                      id: '',
                      naziv: '',
                      jedinica_mere: '',
                      tarifni_broj: ''
                    });
                  }}
                  className="btn-secondary"
                >
                  Otkaži
                </button>
                <button 
                  type="submit" 
                  className="btn-primary"
                  onClick={handleSubmit}
                >
                  {editingMaterial ? 'Ažuriraj materijal' : 'Dodaj materijal'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Materials;