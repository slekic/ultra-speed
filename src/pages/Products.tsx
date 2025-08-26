import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, Edit2, Trash2, Package } from 'lucide-react';
import DataTable from '../components/DataTable';
import { mockProducts, mockNormativ, mockMaterials } from '../data/mockData';
import { Product, Normativ } from '../types';

const Products: React.FC = () => {
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    id: '',
    naziv: '',
    hs_code: '',
    jedinica_mere: ''
  });
  const [normativItems, setNormativItems] = useState<Array<{
    materijal_id: string;
    potrebna_kolicina: number;
  }>>([]);

  // Check if we should open modal on page load (from Quick Actions)
  React.useEffect(() => {
    if (location.state?.openModal) {
      setShowModal(true);
      // Clear the state to prevent reopening on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const columns = [
    { key: 'id', title: 'ID proizvoda', sortable: true },
    { key: 'naziv', title: 'Naziv', sortable: true },
    { key: 'hs_code', title: 'HS kod' },
    { key: 'jedinica_mere', title: 'Jedinica mere' },
    { 
      key: 'normativ', 
      title: 'Stavke normativa', 
      render: (value: any, row: Product) => {
        const bomItems = mockNormativ.filter(n => n.proizvod_id === row.id);
        return (
          <div className="flex items-center space-x-2">
            <Package className="h-4 w-4 text-gray-500" />
            <span>{bomItems.length} stavki</span>
          </div>
        );
      }
    },
    {
      key: 'actions',
      title: 'Akcije',
      render: (value: any, row: Product) => (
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

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      id: product.id,
      naziv: product.naziv,
      hs_code: product.hs_code,
      jedinica_mere: product.jedinica_mere
    });
    
    // Load normativ items for this product
    const bomItems = mockNormativ
      .filter(n => n.proizvod_id === product.id)
      .map(n => ({
        materijal_id: n.materijal_id,
        potrebna_kolicina: n.potrebna_kolicina
      }));
    setNormativItems(bomItems);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      console.log('Deleting product:', id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    console.log('Normativ items:', normativItems);
    setShowModal(false);
    setEditingProduct(null);
    setFormData({
      id: '',
      naziv: '',
      hs_code: '',
      jedinica_mere: ''
    });
    setNormativItems([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addNormativItem = () => {
    setNormativItems([...normativItems, { materijal_id: '', potrebna_kolicina: 0 }]);
  };

  const removeNormativItem = (index: number) => {
    setNormativItems(normativItems.filter((_, i) => i !== index));
  };

  const updateNormativItem = (index: number, field: string, value: any) => {
    const updated = [...normativItems];
    updated[index] = { ...updated[index], [field]: value };
    setNormativItems(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Proizvodi</h1>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Dodaj proizvod</span>
        </button>
      </div>

      <DataTable
        data={mockProducts}
        columns={columns}
        searchPlaceholder="Pretraži proizvode..."
      />

      {/* Product Form Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-4xl">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingProduct ? 'Izmeni proizvod' : 'Dodaj novi proizvod'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body space-y-6">
              {/* Product Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">ID proizvoda</label>
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., PRO001"
                    required
                    disabled={!!editingProduct}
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
                  <label className="form-label">HS kod</label>
                  <input
                    type="text"
                    name="hs_code"
                    value={formData.hs_code}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., 7308.90.99"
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
              </div>

              {/* Bill of Materials (Normativ) */}
              <div className="form-section">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="form-section-title">Normativ materijala</h4>
                  <button
                    type="button"
                    onClick={addNormativItem}
                    className="btn-secondary text-sm"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Dodaj materijal
                  </button>
                </div>
                
                <div className="space-y-3">
                  {normativItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 item-container">
                      <div className="flex-1">
                        <label className="form-label text-xs">Materijal</label>
                        <select
                          value={item.materijal_id}
                          onChange={(e) => updateNormativItem(index, 'materijal_id', e.target.value)}
                          className="form-input"
                          required
                        >
                          <option value="">Izaberite materijal</option>
                          {mockMaterials.map(material => (
                            <option key={material.id} value={material.id}>
                              {material.naziv} ({material.id})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="w-40">
                        <label className="form-label text-xs">Potrebna količina</label>
                        <input
                          type="number"
                          placeholder="Količina"
                          value={item.potrebna_kolicina}
                          onChange={(e) => updateNormativItem(index, 'potrebna_kolicina', parseFloat(e.target.value))}
                          className="form-input"
                          step="0.01"
                          min="0"
                          required
                        />
                      </div>
                      <div className="flex items-end">
                        <button
                          type="button"
                          onClick={() => removeNormativItem(index)}
                          className="action-button action-button-delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {normativItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Package className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                      <p>Još nema dodanih materijala</p>
                      <p className="text-sm">Kliknite "Dodaj materijal" da počnete kreiranje normativa</p>
                    </div>
                  )}
                </div>
              </div>
            </form>
            
            <div className="modal-footer">
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingProduct(null);
                    setFormData({
                      id: '',
                      naziv: '',
                      hs_code: '',
                      jedinica_mere: ''
                    });
                    setNormativItems([]);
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
                  {editingProduct ? 'Ažuriraj proizvod' : 'Dodaj proizvod'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;