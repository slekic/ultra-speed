import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Package, Filter, X } from 'lucide-react';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { 
  mockOutgoingDocuments, 
  mockOutgoingDocumentItems, 
  mockIncomingDocuments,
  mockIncomingDocumentItems,
  mockProducts, 
  mockNormativ, 
  mockMaterials 
} from '../data/mockData';
import { OutgoingDocument, OutgoingDocumentItem } from '../types';

const OutgoingDocuments: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [editingDocument, setEditingDocument] = useState<OutgoingDocument | null>(null);
  const [filters, setFilters] = useState({
    c1Number: '',
    documentType: '',
    dateStart: '',
    dateEnd: '',
    receiver: '',
    countryOfDispatch: '',
    valueMin: '',
    valueMax: '',
    quantityMin: '',
    quantityMax: ''
  });
  const [formData, setFormData] = useState({
    tip_dokumenta: '',
    broj_c1: '',
    datum: '',
    pdf_fajl: '',
    posiljalac_naziv: '',
    posiljalac_grad: '',
    posiljalac_drzava: '',
    primalac_naziv: '',
    primalac_pib: '',
    primalac_mb: '',
    primalac_grad: '',
    zemlja_otpreme: ''
  });
  const [documentItems, setDocumentItems] = useState<Array<{
    redni_broj: number;
    proizvod_id: string;
    kolicina: number;
    cena: number;
  }>>([]);

  const columns = [
    { key: 'broj_c1', title: 'C1 broj', sortable: true },
    { key: 'tip_dokumenta', title: 'Tip dokumenta', sortable: true },
    { key: 'datum', title: 'Datum', sortable: true },
    { key: 'primalac_naziv', title: 'Primalac' },
    { key: 'zemlja_otpreme', title: 'Zemlja otpreme' },
    { 
      key: 'vrednost_total', 
      title: 'Ukupna vrednost', 
      sortable: true,
      render: (value: number) => `${value.toLocaleString()} RSD`
    },
    { 
      key: 'kolicina_total', 
      title: 'Ukupna količina', 
      sortable: true,
      render: (value: number) => value.toLocaleString()
    },
    {
      key: 'actions',
      title: 'Akcije',
      render: (value: any, row: OutgoingDocument) => (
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

  const handleEdit = (document: OutgoingDocument) => {
    setEditingDocument(document);
    setFormData({
      tip_dokumenta: document.tip_dokumenta,
      broj_c1: document.broj_c1,
      datum: document.datum,
      pdf_fajl: document.pdf_fajl,
      posiljalac_naziv: document.posiljalac_naziv,
      posiljalac_grad: document.posiljalac_grad,
      posiljalac_drzava: document.posiljalac_drzava,
      primalac_naziv: document.primalac_naziv,
      primalac_pib: document.primalac_pib,
      primalac_mb: document.primalac_mb,
      primalac_grad: document.primalac_grad,
      zemlja_otpreme: document.zemlja_otpreme
    });
    
    // Load document items
    const items = mockOutgoingDocumentItems
      .filter(item => item.izlazni_dokument_id === document.id)
      .map(item => ({
        redni_broj: item.redni_broj,
        proizvod_id: item.proizvod_id,
        kolicina: item.kolicina,
        cena: item.cena
      }));
    setDocumentItems(items);
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      console.log('Deleting document:', id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    console.log('Document items:', documentItems);
    setShowModal(false);
    setEditingDocument(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      tip_dokumenta: '',
      broj_c1: '',
      datum: '',
      pdf_fajl: '',
      posiljalac_naziv: '',
      posiljalac_grad: '',
      posiljalac_drzava: '',
      primalac_naziv: '',
      primalac_pib: '',
      primalac_mb: '',
      primalac_grad: '',
      zemlja_otpreme: ''
    });
    setDocumentItems([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addDocumentItem = () => {
    const nextRedni = documentItems.length > 0 ? Math.max(...documentItems.map(item => item.redni_broj)) + 1 : 1;
    setDocumentItems([...documentItems, { 
      redni_broj: nextRedni,
      proizvod_id: '',
      kolicina: 0,
      cena: 0
    }]);
  };

  const removeDocumentItem = (index: number) => {
    setDocumentItems(documentItems.filter((_, i) => i !== index));
  };

  const updateDocumentItem = (index: number, field: string, value: any) => {
    const updated = [...documentItems];
    updated[index] = { ...updated[index], [field]: value };
    setDocumentItems(updated);
  };

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      c1Number: '',
      documentType: '',
      dateStart: '',
      dateEnd: '',
      receiver: '',
      countryOfDispatch: '',
      valueMin: '',
      valueMax: '',
      quantityMin: '',
      quantityMax: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  const calculateTotals = () => {
    const kolicina_total = documentItems.reduce((total, item) => total + item.kolicina, 0);
    const vrednost_total = documentItems.reduce((total, item) => total + (item.kolicina * item.cena), 0);
    return { kolicina_total, vrednost_total };
  };

  // Helper functions for derived fields
  const getProductInfo = (productId: string) => {
    return mockProducts.find(p => p.id === productId);
  };

  const getProductNormativ = (productId: string) => {
    return mockNormativ.filter(n => n.proizvod_id === productId);
  };

  const getMaterialInfo = (materialId: string) => {
    return mockMaterials.find(m => m.id === materialId);
  };

  // FIFO logic to calculate material consumption and proof of origin
  const calculateMaterialConsumption = (productId: string, productQuantity: number) => {
    const normativItems = getProductNormativ(productId);
    const materialBreakdown: Array<{
      materijal_id: string;
      material_name: string;
      required_quantity: number;
      unit: string;
      c4_entries: Array<{
        c4_number: string;
        quantity_used: number;
        unit_cost: number;
        total_cost: number;
        dokazuje_poreklo: boolean;
      }>;
      total_with_proof: number;
      total_without_proof: number;
      cost_with_proof: number;
      cost_without_proof: number;
    }> = [];

    let totalCostWithProof = 0;
    let totalCostWithoutProof = 0;
    let totalQuantityWithProof = 0;
    let totalQuantityWithoutProof = 0;

    normativItems.forEach(normativItem => {
      const material = getMaterialInfo(normativItem.materijal_id);
      const totalNeeded = normativItem.potrebna_kolicina * productQuantity;
      
      // Get all C4 entries for this material (FIFO order - oldest first)
      const c4Entries = mockIncomingDocumentItems
        .filter(item => item.materijal_id === normativItem.materijal_id)
        .sort((a, b) => a.ulazni_dokument_id - b.ulazni_dokument_id); // FIFO by document ID
      
      let remainingNeeded = totalNeeded;
      const usedEntries: Array<{
        c4_number: string;
        quantity_used: number;
        unit_cost: number;
        total_cost: number;
        dokazuje_poreklo: boolean;
      }> = [];
      
      let materialCostWithProof = 0;
      let materialCostWithoutProof = 0;
      let materialQuantityWithProof = 0;
      let materialQuantityWithoutProof = 0;

      for (const entry of c4Entries) {
        if (remainingNeeded <= 0) break;
        
        const c4Doc = mockIncomingDocuments.find(doc => doc.id === entry.ulazni_dokument_id);
        const quantityToUse = Math.min(remainingNeeded, entry.kolicina);
        const totalCost = quantityToUse * entry.cena_po_jedinici;
        
        usedEntries.push({
          c4_number: c4Doc?.broj_c4 || `C4-${entry.ulazni_dokument_id}`,
          quantity_used: quantityToUse,
          unit_cost: entry.cena_po_jedinici,
          total_cost: totalCost,
          dokazuje_poreklo: entry.dokazuje_poreklo
        });
        
        if (entry.dokazuje_poreklo) {
          materialCostWithProof += totalCost;
          materialQuantityWithProof += quantityToUse;
        } else {
          materialCostWithoutProof += totalCost;
          materialQuantityWithoutProof += quantityToUse;
        }
        
        remainingNeeded -= quantityToUse;
      }
      
      totalCostWithProof += materialCostWithProof;
      totalCostWithoutProof += materialCostWithoutProof;
      totalQuantityWithProof += materialQuantityWithProof;
      totalQuantityWithoutProof += materialQuantityWithoutProof;
      
      materialBreakdown.push({
        materijal_id: normativItem.materijal_id,
        material_name: material?.naziv || normativItem.materijal_id,
        required_quantity: totalNeeded,
        unit: material?.jedinica_mere || 'unit',
        c4_entries: usedEntries,
        total_with_proof: materialQuantityWithProof,
        total_without_proof: materialQuantityWithoutProof,
        cost_with_proof: materialCostWithProof,
        cost_without_proof: materialCostWithoutProof
      });
    });

    const totalQuantity = totalQuantityWithProof + totalQuantityWithoutProof;
    const percentageWithProof = totalQuantity > 0 ? (totalQuantityWithProof / totalQuantity) * 100 : 0;
    const percentageWithoutProof = totalQuantity > 0 ? (totalQuantityWithoutProof / totalQuantity) * 100 : 0;

    return {
      materialBreakdown,
      totalCostWithProof,
      totalCostWithoutProof,
      percentageWithProof,
      percentageWithoutProof,
      totalMaterialCost: totalCostWithProof + totalCostWithoutProof
    };
  };

  const { kolicina_total, vrednost_total } = calculateTotals();

  return (
   
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Izlazni dokumenti</h1>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Novi dokument</span>
        </button>
      </div>

      {/* Filter Section */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Filter className="h-5 w-5 text-gray-500" />
              <h3 className="text-lg font-medium text-gray-900">Filteri</h3>
              {hasActiveFilters && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Aktivni
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1"
                >
                  <X className="h-4 w-4" />
                  <span>Obriši sve</span>
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary text-sm"
              >
                {showFilters ? 'Sakrij filtere' : 'Prikaži filtere'}
              </button>
            </div>
          </div>
        </div>
        
        {showFilters && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* C1 Number */}
              <div>
                <label className="form-label">C1 broj</label>
                <input
                  type="text"
                  value={filters.c1Number}
                  onChange={(e) => handleFilterChange('c1Number', e.target.value)}
                  placeholder="e.g., C1-2024-001"
                  className="form-input"
                />
              </div>

              {/* Document Type */}
              <div>
                <label className="form-label">Tip dokumenta</label>
                <select
                  value={filters.documentType}
                  onChange={(e) => handleFilterChange('documentType', e.target.value)}
                  className="form-input"
                >
                  <option value="">Svi tipovi</option>
                  <option value="Izvozna deklaracija">Izvozna deklaracija</option>
                  <option value="Privremeni izvoz">Privremeni izvoz</option>
                  <option value="Reeksport">Reeksport</option>
                </select>
              </div>

              {/* Receiver */}
              <div>
                <label className="form-label">Primalac</label>
                <input
                  type="text"
                  value={filters.receiver}
                  onChange={(e) => handleFilterChange('receiver', e.target.value)}
                  placeholder="Naziv kompanije primaoca"
                  className="form-input"
                />
              </div>

              {/* Country of Dispatch */}
              <div>
                <label className="form-label">Zemlja otpreme</label>
                <select
                  value={filters.countryOfDispatch}
                  onChange={(e) => handleFilterChange('countryOfDispatch', e.target.value)}
                  className="form-input"
                >
                  <option value="">Sve zemlje</option>
                  <option value="Srbija">Srbija</option>
                  <option value="Hrvatska">Hrvatska</option>
                  <option value="Slovenija">Slovenija</option>
                  <option value="Bosna i Hercegovina">Bosna i Hercegovina</option>
                  <option value="Crna Gora">Crna Gora</option>
                  <option value="Makedonija">Makedonija</option>
                  <option value="Albanija">Albanija</option>
                  <option value="Bugarska">Bugarska</option>
                </select>
              </div>
            </div>

            {/* Date Range and Value/Quantity Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {/* Date Range */}
              <div>
                <label className="form-label">Opseg datuma</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={filters.dateStart}
                    onChange={(e) => handleFilterChange('dateStart', e.target.value)}
                    className="form-input"
                    placeholder="Početni datum"
                  />
                  <input
                    type="date"
                    value={filters.dateEnd}
                    onChange={(e) => handleFilterChange('dateEnd', e.target.value)}
                    className="form-input"
                    placeholder="Krajnji datum"
                  />
                </div>
              </div>

              {/* Total Value Range */}
              <div>
                <label className="form-label">Opseg ukupne vrednosti</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={filters.valueMin}
                    onChange={(e) => handleFilterChange('valueMin', e.target.value)}
                    placeholder="Min vrednost"
                    className="form-input"
                    min="0"
                    step="0.01"
                  />
                  <input
                    type="number"
                    value={filters.valueMax}
                    onChange={(e) => handleFilterChange('valueMax', e.target.value)}
                    placeholder="Maks vrednost"
                    className="form-input"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Total Quantity Range */}
              <div>
                <label className="form-label">Opseg ukupne količine</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={filters.quantityMin}
                    onChange={(e) => handleFilterChange('quantityMin', e.target.value)}
                    placeholder="Min količina"
                    className="form-input"
                    min="0"
                    step="0.01"
                  />
                  <input
                    type="number"
                    value={filters.quantityMax}
                    onChange={(e) => handleFilterChange('quantityMax', e.target.value)}
                    placeholder="Maks količina"
                    className="form-input"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <DataTable
        data={mockOutgoingDocuments}
        columns={columns}
        searchPlaceholder="Pretraži dokumente..."
      />

      {/* Document Form Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-7xl">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingDocument ? 'Izmeni izlazni dokument' : 'Novi izlazni dokument'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body space-y-6">
              {/* Document Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="form-label">Tip dokumenta</label>
                  <select
                    name="tip_dokumenta"
                    value={formData.tip_dokumenta}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="">Izaberite tip</option>
                    <option value="Izvozna deklaracija">Izvozna deklaracija</option>
                    <option value="Privremeni izvoz">Privremeni izvoz</option>
                    <option value="Reeksport">Reeksport</option>
                  </select>
                </div>
                
                <div>
                  <label className="form-label">C1 broj</label>
                  <input
                    type="text"
                    name="broj_c1"
                    value={formData.broj_c1}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label">Datum</label>
                  <input
                    type="date"
                    name="datum"
                    value={formData.datum}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label">PDF fajl</label>
                  <input
                    type="text"
                    name="pdf_fajl"
                    value={formData.pdf_fajl}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="filename.pdf"
                  />
                </div>
              </div>

              {/* Sender Info */}
              <div className="form-section">
                <h4 className="form-section-subtitle">Informacije o pošaljiocu</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="form-label">Naziv pošaljioca</label>
                    <input
                      type="text"
                      name="posiljalac_naziv"
                      value={formData.posiljalac_naziv}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">Grad pošaljioca</label>
                    <input
                      type="text"
                      name="posiljalac_grad"
                      value={formData.posiljalac_grad}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">Zemlja pošaljioca</label>
                    <input
                      type="text"
                      name="posiljalac_drzava"
                      value={formData.posiljalac_drzava}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Receiver Info */}
              <div className="form-section">
                <h4 className="form-section-subtitle">Informacije o primaocu</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="form-label">Naziv primaoca</label>
                    <input
                      type="text"
                      name="primalac_naziv"
                      value={formData.primalac_naziv}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">PIB</label>
                    <input
                      type="text"
                      name="primalac_pib"
                      value={formData.primalac_pib}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">MB</label>
                    <input
                      type="text"
                      name="primalac_mb"
                      value={formData.primalac_mb}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">Grad primaoca</label>
                    <input
                      type="text"
                      name="primalac_grad"
                      value={formData.primalac_grad}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="form-label">Zemlja otpreme</label>
                <input
                  type="text"
                  name="zemlja_otpreme"
                  value={formData.zemlja_otpreme}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              {/* Document Items */}
              <div className="form-section">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="form-section-title">Stavke dokumenta</h4>
                  <button
                    type="button"
                    onClick={addDocumentItem}
                    className="btn-secondary text-sm"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Dodaj stavku
                  </button>
                </div>
                
                <div className="space-y-4">
                  {documentItems.map((item, index) => {
                    const product = getProductInfo(item.proizvod_id);
                    const normativItems = getProductNormativ(item.proizvod_id);
                    const materialConsumption = calculateMaterialConsumption(item.proizvod_id, item.kolicina);
                    const addedValue = (item.kolicina * item.cena) - materialConsumption.totalMaterialCost;
                    
                    return (
                      <div key={index} className="item-container">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <label className="form-label text-xs">Redni broj</label>
                            <input
                              type="number"
                              value={item.redni_broj}
                              onChange={(e) => updateDocumentItem(index, 'redni_broj', parseInt(e.target.value))}
                              className="form-input"
                              min="1"
                              required
                            />
                          </div>
                          
                          <div>
                            <label className="form-label text-xs">Proizvod</label>
                            <select
                              value={item.proizvod_id}
                              onChange={(e) => updateDocumentItem(index, 'proizvod_id', e.target.value)}
                              className="form-input"
                              required
                            >
                              <option value="">Izaberite proizvod</option>
                              {mockProducts.map(product => (
                                <option key={product.id} value={product.id}>
                                  {product.naziv} ({product.id})
                                </option>
                              ))}
                            </select>
                          </div>
                          
                          <div>
                            <label className="form-label text-xs">Količina</label>
                            <input
                              type="number"
                              value={item.kolicina}
                              onChange={(e) => updateDocumentItem(index, 'kolicina', parseFloat(e.target.value))}
                              className="form-input"
                              step="0.01"
                              min="0"
                              required
                            />
                          </div>
                          
                          <div>
                            <label className="form-label text-xs">Cena po jedinici</label>
                            <input
                              type="number"
                              value={item.cena}
                              onChange={(e) => updateDocumentItem(index, 'cena', parseFloat(e.target.value))}
                              className="form-input"
                              step="0.01"
                              min="0"
                              required
                            />
                          </div>
                        </div>
                        
                        {/* Display derived product information */}
                        {product && (
                          <div className="item-info-panel">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                              <div>
                                <span className="font-medium text-gray-700">Jedinica mere:</span>
                                <span className="ml-1 text-gray-900">{product.jedinica_mere}</span>
                              </div>
                              <div>
                                <span className="font-medium text-gray-700">HS kod:</span>
                                <span className="ml-1 text-gray-900">{product.hs_code}</span>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Material Consumption Analysis */}
                        {normativItems.length > 0 && item.kolicina > 0 && (
                          <div className="space-y-4 mt-4">
                            {/* Normativ Overview */}
                            <div className="item-bom-panel">
                              <h5 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <Package className="h-4 w-4 mr-1" />
                                Normativ materijala:
                              </h5>
                              <div className="space-y-2">
                                {materialConsumption.materialBreakdown.map((material, matIndex) => (
                                  <div key={matIndex} className="bg-white p-3 rounded border border-gray-200">
                                    <div className="flex justify-between items-start mb-2">
                                      <div>
                                        <span className="font-medium text-gray-900">{material.material_name}</span>
                                        <span className="text-sm text-gray-500 ml-2">({material.materijal_id})</span>
                                      </div>
                                      <span className="text-sm font-medium text-gray-900">
                                        {material.required_quantity.toFixed(2)} {material.unit}
                                      </span>
                                    </div>
                                    
                                    {/* C4 Entries Used (FIFO) */}
                                    <div className="space-y-1">
                                      <div className="text-xs font-medium text-gray-600 mb-1">FIFO potrošnja:</div>
                                      {material.c4_entries.map((entry, entryIndex) => (
                                        <div key={entryIndex} className="flex justify-between items-center text-xs bg-gray-50 p-2 rounded">
                                          <div className="flex items-center space-x-2">
                                            <span className="font-medium">{entry.c4_number}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                                              entry.dokazuje_poreklo 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                              {entry.dokazuje_poreklo ? 'Sa dokazom' : 'Bez dokaza'}
                                            </span>
                                          </div>
                                          <div className="text-right">
                                            <div>{entry.quantity_used.toFixed(2)} {material.unit}</div>
                                            <div className="text-gray-600">{entry.total_cost.toLocaleString()} RSD</div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            
                            {/* Proof of Origin Analysis */}
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                              <h5 className="text-sm font-medium text-blue-800 mb-3">Analiza dokaza o poreklu:</h5>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                <div className="bg-white p-3 rounded border">
                                  <div className="text-xs text-gray-600">Sa dokazom o poreklu</div>
                                  <div className="text-lg font-bold text-green-600">
                                    {materialConsumption.percentageWithProof.toFixed(1)}%
                                  </div>
                                  <div className="text-sm text-gray-700">
                                    {materialConsumption.totalCostWithProof.toLocaleString()} RSD
                                  </div>
                                </div>
                                
                                <div className="bg-white p-3 rounded border">
                                  <div className="text-xs text-gray-600">Bez dokaza o poreklu</div>
                                  <div className="text-lg font-bold text-yellow-600">
                                    {materialConsumption.percentageWithoutProof.toFixed(1)}%
                                  </div>
                                  <div className="text-sm text-gray-700">
                                    {materialConsumption.totalCostWithoutProof.toLocaleString()} RSD
                                  </div>
                                </div>
                              </div>
                              
                              {/* Added Value Calculation */}
                              <div className="bg-white p-3 rounded border border-gray-300">
                                <div className="text-xs text-gray-600 mb-1">Dodana vrednost proizvoda:</div>
                                <div className="text-sm text-gray-700">
                                  Cena proizvoda: {(item.kolicina * item.cena).toLocaleString()} RSD
                                </div>
                                <div className="text-sm text-gray-700">
                                  Troškovi materijala: {materialConsumption.totalMaterialCost.toLocaleString()} RSD
                                </div>
                                <div className="text-lg font-bold text-purple-600 mt-1">
                                  Dodana vrednost: {addedValue.toLocaleString()} RSD
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Simple Normativ Display (when no quantity specified) */}
                        {normativItems.length > 0 && item.kolicina === 0 && (
                          <div className="item-bom-panel">
                            <h5 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                              <Package className="h-4 w-4 mr-1" />
                              Normativ materijala:
                            </h5>
                            <div className="space-y-1">
                              {normativItems.map((normativItem, normIndex) => {
                                const material = getMaterialInfo(normativItem.materijal_id);
                                return (
                                  <div key={normIndex} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-700">
                                      {material?.naziv || normativItem.materijal_id}
                                    </span>
                                    <span className="font-medium text-gray-900">
                                      {normativItem.potrebna_kolicina} {material?.jedinica_mere}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        
                        <div className="mt-3 flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            {product && (
                              <span>Proizvod: {product.naziv}</span>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <span className="text-sm font-medium text-gray-900">
                              Ukupno: {(item.kolicina * item.cena).toLocaleString()} RSD
                            </span>
                            <button
                              type="button"
                              onClick={() => removeDocumentItem(index)}
                              className="action-button action-button-delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  {documentItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>Još nema dodanih stavki</p>
                      <p className="text-sm">Kliknite "Dodaj stavku" da počnete dodavanje proizvoda</p>
                    </div>
                  )}
                </div>
                
                {documentItems.length > 0 && (
                  <div className="totals-panel">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium text-gray-900">Ukupna količina:</span>
                        <span className="text-xl font-bold text-blue-600">
                          {kolicina_total.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium text-gray-900">Ukupna vrednost:</span>
                        <span className="text-xl font-bold text-blue-600">
                          {vrednost_total.toLocaleString()} RSD
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </form>
            
            <div className="modal-footer">
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingDocument(null);
                    resetForm();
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
                  {editingDocument ? 'Ažuriraj dokument' : 'Napravi dokument'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutgoingDocuments;