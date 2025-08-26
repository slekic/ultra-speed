import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BarChart3, TrendingUp, Package, FileText, Download, Filter, ChevronDown, ChevronRight } from 'lucide-react';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { 
  mockIncomingDocuments, 
  mockOutgoingDocuments, 
  mockIncomingDocumentItems, 
  mockOutgoingDocumentItems,
  mockMaterials,
  mockProducts
} from '../data/mockData';

const Archive: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'materials-c4' | 'materials' | 'products'>('overview');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [expandedC4s, setExpandedC4s] = useState<Set<string>>(new Set());

  // Check if we should open a specific tab (from Dashboard navigation)
  React.useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
      // Clear the state to prevent issues on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Combine all documents for archive view
  const allDocuments = [
    ...mockIncomingDocuments.map(doc => ({ ...doc, type: 'incoming' as const })),
    ...mockOutgoingDocuments.map(doc => ({ ...doc, type: 'outgoing' as const }))
  ].sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime());

  // Calculate material consumption by material ID
  const materialConsumption = mockIncomingDocumentItems.reduce((acc, item) => {
    const material = mockMaterials.find(m => m.id === item.materijal_id);
    if (material) {
      const key = material.id;
      if (!acc[key]) {
        acc[key] = {
          material: material.naziv,
          material_id: material.id,
          total_quantity: 0,
          total_value: 0,
          unit: material.jedinica_mere,
          country: material.zemlja_porekla
        };
      }
      acc[key].total_quantity += item.kolicina;
      acc[key].total_value += item.ukupna_cena;
    }
    return acc;
  }, {} as any);

  // Calculate product output
  const productOutput = mockOutgoingDocumentItems.reduce((acc, item) => {
    const product = mockProducts.find(p => p.id === item.proizvod_id);
    if (product) {
      const key = product.id;
      if (!acc[key]) {
        acc[key] = {
          product: product.naziv,
          product_id: product.id,
          total_quantity: 0,
          total_value: 0,
          unit: product.jedinica_mere
        };
      }
      acc[key].total_quantity += item.kolicina;
      acc[key].total_value += item.total_cena;
    }
    return acc;
  }, {} as any);

  // Materials per C4 with FIFO simulation
  const materialsPerC4 = mockIncomingDocuments.map(doc => {
    const items = mockIncomingDocumentItems.filter(item => item.ulazni_dokument_id === doc.id);
    const materialsWithRemaining = items.map(item => {
      const material = mockMaterials.find(m => m.id === item.materijal_id);
      // Mock remaining quantity (simulate FIFO consumption)
      const consumedPercentage = Math.random() * 0.7; // 0-70% consumed
      const remainingQuantity = item.kolicina * (1 - consumedPercentage);
      
      return {
        ...item,
        material_name: material?.naziv || 'Unknown Material',
        unit: material?.jedinica_mere || 'unit',
        remaining_quantity: remainingQuantity,
        consumed_quantity: item.kolicina - remainingQuantity,
        country_of_origin: material?.zemlja_porekla || 'Unknown'
      };
    });
    
    return {
      ...doc,
      materials: materialsWithRemaining
    };
  });

  const toggleC4Expansion = (c4Number: string) => {
    const newExpanded = new Set(expandedC4s);
    if (newExpanded.has(c4Number)) {
      newExpanded.delete(c4Number);
    } else {
      newExpanded.add(c4Number);
    }
    setExpandedC4s(newExpanded);
  };

  const documentColumns = [
    { 
      key: 'document_number', 
      title: 'Broj dokumenta', 
      sortable: true,
      render: (value: any, row: any) => row.type === 'incoming' ? row.broj_c4 : row.broj_c1
    },
    { 
      key: 'type', 
      title: 'Type', 
      render: (value: string) => (
        <StatusBadge 
          status={value === 'incoming' ? 'Incoming' : 'Outgoing'} 
          variant={value === 'incoming' ? 'success' : 'warning'} 
        />
      )
    },
    { key: 'datum', title: 'Date', sortable: true },
    { 
      key: 'partner', 
      title: 'Partner',
      render: (value: any, row: any) => row.type === 'incoming' ? row.posiljalac_naziv : row.primalac_naziv
    },
    { 
      key: 'vrednost_total', 
      title: 'Total Value', 
      sortable: true,
      render: (value: number, row: any) => `${value.toLocaleString()} ${row.type === 'incoming' ? row.valuta || 'RSD' : 'RSD'}`
    },
    { 
      key: 'kolicina_total', 
      title: 'Total Quantity', 
      sortable: true,
      render: (value: number) => value.toLocaleString()
    }
  ];

  const materialColumns = [
    { key: 'material', title: 'Materijal', sortable: true },
    { key: 'material_id', title: 'ID materijala', sortable: true },
    { key: 'country', title: 'Zemlja porekla', sortable: true },
    { 
      key: 'total_quantity', 
      title: 'Ukupna količina', 
      sortable: true,
      render: (value: number, row: any) => `${value.toLocaleString()} ${row.unit}`
    },
    { 
      key: 'total_value', 
      title: 'Total Value', 
      sortable: true,
      render: (value: number) => `${value.toLocaleString()} RSD`
    }
  ];

  const productColumns = [
    { key: 'product', title: 'Proizvod', sortable: true },
    { key: 'product_id', title: 'ID proizvoda', sortable: true },
    { 
      key: 'total_quantity', 
      title: 'Ukupna količina', 
      sortable: true,
      render: (value: number, row: any) => `${value.toLocaleString()} ${row.unit}`
    },
    { 
      key: 'total_value', 
      title: 'Total Value', 
      sortable: true,
      render: (value: number) => `${value.toLocaleString()} RSD`
    }
  ];

  const stats = [
    {
      name: 'Ukupno dokumenata',
      value: allDocuments.length,
      icon: FileText,
      color: 'bg-blue-500',
      description: 'Svi obrađeni dokumenti'
    },
    {
      name: 'Tipova materijala',
      value: Object.keys(materialConsumption).length,
      icon: Package,
      color: 'bg-emerald-500',
      description: 'Različitih korišćenih materijala'
    },
    {
      name: 'Proizvedenih proizvoda',
      value: Object.keys(productOutput).length,
      icon: TrendingUp,
      color: 'bg-amber-500',
      description: 'Različitih proizvedenih proizvoda'
    },
    {
      name: 'Ukupna vrednost',
      value: `${(mockIncomingDocuments.reduce((sum, doc) => sum + doc.vrednost_total, 0) + 
               mockOutgoingDocuments.reduce((sum, doc) => sum + doc.vrednost_total, 0)).toLocaleString()}`,
      icon: BarChart3,
      color: 'bg-purple-500',
      description: 'Kombinovana vrednost transakcija'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Arhiva</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="form-input text-sm"
            />
            <span className="text-gray-500">to</span>
            <span className="text-gray-500">do</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="form-input text-sm"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Izvezi</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', name: 'Pregled', icon: BarChart3 },
            { id: 'documents', name: 'Svi dokumenti', icon: FileText },
            { id: 'materials-c4', name: 'Materijali po C4', icon: Package },
            { id: 'materials', name: 'Rezime materijala', icon: Package },
            { id: 'products', name: 'Rezime proizvoda', icon: TrendingUp }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.name} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Početna količina</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Documents</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {allDocuments.slice(0, 5).map((doc) => (
                    <div key={`${doc.type}-${doc.id}`} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${doc.type === 'incoming' ? 'bg-blue-100' : 'bg-green-100'}`}>
                          <FileText className={`h-4 w-4 ${doc.type === 'incoming' ? 'text-blue-600' : 'text-green-600'}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {doc.type === 'incoming' ? (doc as any).broj_c4 : (doc as any).broj_c1}
                          </p>
                          <p className="text-xs text-gray-500">
                            {doc.type === 'incoming' ? (doc as any).posiljalac_naziv : (doc as any).primalac_naziv}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {(doc as any).vrednost_total.toLocaleString()} {doc.type === 'incoming' ? (doc as any).valuta || 'RSD' : 'RSD'}
                        </p>
                        <p className="text-xs text-gray-500">{doc.datum}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Top Materials by Value</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {Object.values(materialConsumption)
                    .sort((a: any, b: any) => b.total_value - a.total_value)
                    .slice(0, 5)
                    .map((item: any, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-gray-100">
                            <Package className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{item.material}</p>
                            <p className="text-xs text-gray-500">{item.material_id} • {item.country}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">
                            {item.total_value.toLocaleString()} RSD
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.total_quantity.toLocaleString()} {item.unit}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="space-y-4">
          <DataTable
            data={allDocuments}
            columns={documentColumns}
            searchPlaceholder="Search all documents..."
          />
        </div>
      )}

      {activeTab === 'materials-c4' && (
        <div className="space-y-4">
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Materials per C4 Document (FIFO Tracking)</h3>
              <p className="text-sm text-gray-500 mt-1">Click on a C4 document to view material details and remaining quantities</p>
            </div>
            <div className="divide-y divide-gray-200">
              {materialsPerC4.map((doc) => (
                <div key={doc.id}>
                  {/* C4 Header Row */}
                  <div 
                    className="px-6 py-4 hover:bg-gray-50 cursor-pointer"
                    onClick={() => toggleC4Expansion(doc.broj_c4)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          {expandedC4s.has(doc.broj_c4) ? (
                            <ChevronDown className="h-4 w-4 text-gray-500" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-gray-500" />
                          )}
                        </div>
                        <div className="p-2 rounded-lg bg-blue-100">
                          <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.broj_c4}</p>
                          <p className="text-xs text-gray-500">{doc.posiljalac_naziv} • {doc.datum}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {doc.materials.length} materials
                        </p>
                        <p className="text-xs text-gray-500">
                          {doc.vrednost_total.toLocaleString()} {doc.valuta}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Materials */}
                  {expandedC4s.has(doc.broj_c4) && (
                    <div className="px-6 pb-4 bg-gray-50">
                      <div className="space-y-3">
                        {doc.materials.map((material, index) => (
                          <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{material.material_name}</p>
                                <p className="text-xs text-gray-500">ID: {material.materijal_id}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Zemlja porekla</p>
                                <p className="text-sm text-gray-700">{material.country_of_origin}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Original Quantity</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {material.kolicina.toLocaleString()} {material.unit}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Dokaz o poreklu</p>
                                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                  material.dokazuje_poreklo 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {material.dokazuje_poreklo ? 'Da' : 'Ne'}
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Consumed</p>
                                <p className="text-sm font-medium text-red-600">
                                  {material.consumed_quantity.toFixed(2)} {material.unit}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Remaining</p>
                                <p className="text-sm font-medium text-green-600">
                                  {material.remaining_quantity.toFixed(2)} {material.unit}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full" 
                                  style={{ width: `${(material.remaining_quantity / material.kolicina) * 100}%` }}
                                ></div>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {((material.remaining_quantity / material.kolicina) * 100).toFixed(1)}% remaining
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'materials' && (
        <div className="space-y-4">
          <DataTable
            data={Object.values(materialConsumption)}
            columns={materialColumns}
            searchPlaceholder="Search materials..."
          />
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-4">
          <DataTable
            data={Object.values(productOutput)}
            columns={productColumns}
            searchPlaceholder="Pretraži proizvode..."
          />
        </div>
      )}
    </div>
  );
};

export default Archive;