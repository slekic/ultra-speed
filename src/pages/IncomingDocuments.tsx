import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, Edit2, Trash2, Filter, X } from 'lucide-react';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { mockIncomingDocuments, mockIncomingDocumentItems, mockMaterials } from '../data/mockData';
import { IncomingDocument, IncomingDocumentItem } from '../types';

const IncomingDocuments: React.FC = () => {
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [editingDocument, setEditingDocument] = useState<IncomingDocument | null>(null);
  const [filters, setFilters] = useState({
    c4Number: '',
    documentType: '',
    dateStart: '',
    dateEnd: '',
    sender: '',
    countryOfDispatch: '',
    valueMin: '',
    valueMax: '',
    quantityMin: '',
    quantityMax: ''
  });
  const [formData, setFormData] = useState({
    tip_dokumenta: '',
    broj_terminala: '',
    broj_c4: '',
    datum: '',
    pdf_fajl: '',
    posiljalac_naziv: '',
    posiljalac_grad: '',
    posiljalac_drzava: '',
    primalac_naziv: '',
    primalac_pib: '',
    primalac_mb: '',
    primalac_grad: '',
    zemlja_otpreme: '',
    valuta: 'RSD',
    paritet: 'EXW'
  });
  const [documentItems, setDocumentItems] = useState<Array<{
    broj_fakture: string;
    redni_broj: number;
    materijal_id: string;
    kolicina: number;
    cena_po_jedinici: number;
    dokazuje_poreklo: boolean;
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
    { key: 'broj_c4', title: 'C4 broj', sortable: true },
    { key: 'tip_dokumenta', title: 'Tip dokumenta', sortable: true },
    { key: 'datum', title: 'Datum', sortable: true },
    { key: 'posiljalac_naziv', title: 'Pošaljilac' },
    { key: 'zemlja_otpreme', title: 'Zemlja otpreme' },
    { 
      key: 'vrednost_total', 
      title: 'Ukupna vrednost', 
      sortable: true,
      render: (value: number, row: IncomingDocument) => `${value.toLocaleString()} ${row.valuta}`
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
      render: (value: any, row: IncomingDocument) => (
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

  const handleEdit = (document: IncomingDocument) => {
    setEditingDocument(document);
    setFormData({
      tip_dokumenta: document.tip_dokumenta,
      broj_terminala: document.broj_terminala,
      broj_c4: document.broj_c4,
      datum: document.datum,
      pdf_fajl: document.pdf_fajl,
      posiljalac_naziv: document.posiljalac_naziv,
      posiljalac_grad: document.posiljalac_grad,
      posiljalac_drzava: document.posiljalac_drzava,
      primalac_naziv: document.primalac_naziv,
      primalac_pib: document.primalac_pib,
      primalac_mb: document.primalac_mb,
      primalac_grad: document.primalac_grad,
      zemlja_otpreme: document.zemlja_otpreme,
      valuta: document.valuta,
      paritet: document.paritet
    });
    
    // Load document items
    const items = mockIncomingDocumentItems
      .filter(item => item.ulazni_dokument_id === document.id)
      .map(item => ({
        broj_fakture: item.broj_fakture,
        redni_broj: item.redni_broj,
        materijal_id: item.materijal_id,
        kolicina: item.kolicina,
        cena_po_jedinici: item.cena_po_jedinici,
        dokazuje_poreklo: item.dokazuje_poreklo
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
      broj_terminala: '',
      broj_c4: '',
      datum: '',
      pdf_fajl: '',
      posiljalac_naziv: '',
      posiljalac_grad: '',
      posiljalac_drzava: '',
      primalac_naziv: '',
      primalac_pib: '',
      primalac_mb: '',
      primalac_grad: '',
      zemlja_otpreme: '',
      valuta: 'RSD',
      paritet: 'EXW'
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
      broj_fakture: '',
      redni_broj: nextRedni,
      materijal_id: '',
      kolicina: 0,
      cena_po_jedinici: 0,
      dokazuje_poreklo: false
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
      c4Number: '',
      documentType: '',
      dateStart: '',
      dateEnd: '',
      sender: '',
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
    const vrednost_total = documentItems.reduce((total, item) => total + (item.kolicina * item.cena_po_jedinici), 0);
    return { kolicina_total, vrednost_total };
  };

  const { kolicina_total, vrednost_total } = calculateTotals();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Ulazni dokumenti</h1>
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
              {/* C4 Number */}
              <div>
                <label className="form-label">C4 broj</label>
                <input
                  type="text"
                  value={filters.c4Number}
                  onChange={(e) => handleFilterChange('c4Number', e.target.value)}
                  placeholder="e.g., C4-2024-001"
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
                  <option value="Carinska deklaracija">Carinska deklaracija</option>
                  <option value="Uvozna deklaracija">Uvozna deklaracija</option>
                  <option value="Privremeni uvoz">Privremeni uvoz</option>
                </select>
              </div>

              {/* Sender */}
              <div>
                <label className="form-label">Pošaljilac</label>
                <input
                  type="text"
                  value={filters.sender}
                  onChange={(e) => handleFilterChange('sender', e.target.value)}
                  placeholder="Naziv kompanije pošaljioca"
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
                  <option value="Nemačka">Nemačka</option>
                  <option value="Italija">Italija</option>
                  <option value="Francuska">Francuska</option>
                  <option value="Poljska">Poljska</option>
                  <option value="Turska">Turska</option>
                  <option value="Španija">Španija</option>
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
        data={mockIncomingDocuments}
        columns={columns}
        searchPlaceholder="Pretraži dokumente..."
      />

      {/* Document Form Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-6xl">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingDocument ? 'Izmeni ulazni dokument' : 'Novi ulazni dokument'}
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
                    <option value="Carinska deklaracija">Carinska deklaracija</option>
                    <option value="Uvozna deklaracija">Uvozna deklaracija</option>
                    <option value="Privremeni uvoz">Privremeni uvoz</option>
                  </select>
                </div>
                
                <div>
                  <label className="form-label">Broj terminala</label>
                  <input
                    type="text"
                    name="broj_terminala"
                    value={formData.broj_terminala}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label">C4 broj</label>
                  <input
                    type="text"
                    name="broj_c4"
                    value={formData.broj_c4}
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                
                <div>
                  <label className="form-label">Valuta</label>
                  <select
                    name="valuta"
                    value={formData.valuta}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="RSD">RSD</option>
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
                
                <div>
                  <label className="form-label">Paritet</label>
                  <select
                    name="paritet"
                    value={formData.paritet}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="EXW">EXW</option>
                    <option value="CIF">CIF</option>
                    <option value="DAP">DAP</option>
                    <option value="FOB">FOB</option>
                  </select>
                </div>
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
                  {documentItems.map((item, index) => (
                    <div key={index} className="item-container">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                        <div>
                          <label className="form-label text-xs">Broj fakture</label>
                          <input
                            type="text"
                            value={item.broj_fakture}
                            onChange={(e) => updateDocumentItem(index, 'broj_fakture', e.target.value)}
                            className="form-input"
                            required
                          />
                        </div>
                        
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
                          <label className="form-label text-xs">Materijal</label>
                          <select
                            value={item.materijal_id}
                            onChange={(e) => updateDocumentItem(index, 'materijal_id', e.target.value)}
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
                            value={item.cena_po_jedinici}
                            onChange={(e) => updateDocumentItem(index, 'cena_po_jedinici', parseFloat(e.target.value))}
                            className="form-input"
                            step="0.01"
                            min="0"
                            required
                          />
                        </div>
                        
                        <div className="flex items-end">
                          <button
                            type="button"
                            onClick={() => removeDocumentItem(index)}
                            className="action-button action-button-delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Proof of Origin Checkbox - NEW FEATURE */}
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={item.dokazuje_poreklo}
                            onChange={(e) => updateDocumentItem(index, 'dokazuje_poreklo', e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm font-medium text-blue-800">
                            Dokaz o poreklu?
                          </span>
                          <span className="text-xs text-blue-600">
                            (Označava da li ovaj materijal na ovom C4 dokumentu ima dokaz o poreklu)
                          </span>
                        </label>
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          {mockMaterials.find(m => m.id === item.materijal_id) && (
                            <span>
                              Materijal: {mockMaterials.find(m => m.id === item.materijal_id)?.naziv} 
                              ({mockMaterials.find(m => m.id === item.materijal_id)?.jedinica_mere})
                            </span>
                          )}
                        </div>
                        
                        <span className="text-sm font-medium text-gray-900">
                          Ukupno: {(item.kolicina * item.cena_po_jedinici).toLocaleString()} {formData.valuta}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  {documentItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>Još nema dodanih stavki</p>
                      <p className="text-sm">Kliknite "Dodaj stavku" da počnete dodavanje materijala</p>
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
                          {vrednost_total.toLocaleString()} {formData.valuta}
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

export default IncomingDocuments;