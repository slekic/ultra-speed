import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, Package, FileText, ShoppingCart, Activity, Plus, Archive, Eye, ChevronRight } from 'lucide-react';
import { mockIncomingDocuments, mockOutgoingDocuments, mockMaterials, mockProducts, mockIncomingDocumentItems } from '../data/mockData';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Calculate current stock (mock calculation based on incoming documents)
  const currentStock = mockIncomingDocumentItems.reduce((acc, item) => {
    const material = mockMaterials.find(m => m.id === item.materijal_id);
    if (material) {
      const key = material.id;
      if (!acc[key]) {
        acc[key] = {
          material: material.naziv,
          material_id: material.id,
          quantity: 0,
          unit: material.jedinica_mere,
          value: 0,
          action: () => navigate('/archive', { state: { activeTab: 'materials-c4' } })
        };
      }
      acc[key].quantity += item.kolicina;
      acc[key].value += item.ukupna_cena;
    }
    return acc;
  }, {} as any);

  const totalStockValue = Object.values(currentStock).reduce((sum: number, item: any) => sum + item.value, 0);

  const stats = [
    {
      name: 'Ukupno materijala',
      value: mockMaterials.length,
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      name: 'Ukupno proizvoda',
      value: mockProducts.length,
      icon: ShoppingCart,
      color: 'bg-emerald-500'
    },
    {
      name: 'Ulazni dokumenti',
      value: mockIncomingDocuments.length,
      icon: FileText,
      color: 'bg-amber-500'
    },
    {
      name: 'Izlazni dokumenti',
      value: mockOutgoingDocuments.length,
      icon: FileText,
      color: 'bg-purple-500'
    },
    {
      name: 'Vrednost trenutnih zaliha',
      value: `${totalStockValue.toLocaleString()} RSD`,
      icon: TrendingUp,
      color: 'bg-indigo-500'
    }
  ];

  // Recent incoming documents
  const recentIncomingDocuments = mockIncomingDocuments
    .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())
    .slice(0, 5);

  // Recent outgoing documents
  const recentOutgoingDocuments = mockOutgoingDocuments
    .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())
    .slice(0, 5);

  // Materials per C4 with FIFO simulation (limited for dashboard)
  const materialsPerC4Dashboard = mockIncomingDocuments
    .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())
    .slice(0, 3) // Limit to 3 most recent C4 documents
    .map(doc => {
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
          remaining_percentage: ((remainingQuantity / item.kolicina) * 100),
          country_of_origin: material?.zemlja_porekla || 'Unknown'
        };
      });
      
      return {
        ...doc,
        materials: materialsWithRemaining
      };
    });

  const quickActions = [
    {
      name: 'Dodaj ulazni dokument',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      action: () => navigate('/dashboard/incoming', { state: { openModal: true } })
    },
    {
      name: 'Dodaj materijal',
      icon: Package,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 hover:bg-emerald-100',
      action: () => navigate('/dashboard/materials', { state: { openModal: true } })
    },
    {
      name: 'Napravi proizvod',
      icon: ShoppingCart,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 hover:bg-amber-100',
      action: () => navigate('/dashboard/products', { state: { openModal: true } })
    },
    {
      name: 'Pogledaj arhivu',
      icon: Archive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      action: () => navigate('/dashboard/archive')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Incoming Documents */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Nedavni ulazni dokumenti</h3>
              <Link 
                to="/dashboard/incoming" 
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Pogledaj sve
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentIncomingDocuments.map((doc) => (
                <div key={`incoming-${doc.id}`} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-blue-100">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {doc.broj_c4}
                      </p>
                      <p className="text-xs text-gray-500">
                        {doc.posiljalac_naziv}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {doc.vrednost_total.toLocaleString()} {doc.valuta}
                    </p>
                    <p className="text-xs text-gray-500">{doc.datum}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Outgoing Documents */}
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Nedavni izlazni dokumenti</h3>
              <Link 
                to="/dashboard/outgoing" 
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Pogledaj sve
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentOutgoingDocuments.map((doc) => (
                <div key={`outgoing-${doc.id}`} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-green-100">
                      <FileText className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {doc.broj_c1}
                      </p>
                      <p className="text-xs text-gray-500">
                        {doc.primalac_naziv}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {doc.vrednost_total.toLocaleString()} RSD
                    </p>
                    <p className="text-xs text-gray-500">{doc.datum}</p>
                  </div>
                </div>
              ))}
              
              {recentOutgoingDocuments.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p>Još nema izlaznih dokumenata</p>
                  <p className="text-sm">Napravite prvi izlazni dokument da ga vidite ovde</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Current Materials by C4 (FIFO Tracking) */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Trenutni materijali po C4 (FIFO praćenje)</h3>
            <Link 
              to="/dashboard/archive"
              state={{ activeTab: 'materials-c4' }}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Pogledaj sve
            </Link>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {materialsPerC4Dashboard.map((doc) => (
              <div key={doc.id} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* C4 Header */}
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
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
                        {doc.materials.length} materijala
                      </p>
                      <p className="text-xs text-gray-500">
                        {doc.vrednost_total.toLocaleString()} {doc.valuta}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Materials List */}
                <div className="p-4 space-y-3">
                  {doc.materials.map((material, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{material.material_name}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <span>ID: {material.materijal_id}</span>
                              <span>•</span>
                              <span>{material.country_of_origin}</span>
                              <span>•</span>
                              <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                                material.dokazuje_poreklo 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                {material.dokazuje_poreklo ? 'Sa dokazom' : 'Bez dokaza'}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-green-600">
                              {material.remaining_quantity.toFixed(1)} {material.unit} preostalo
                            </p>
                            <p className="text-xs text-gray-500">
                              od {material.kolicina.toLocaleString()} {material.unit} početno
                            </p>
                          </div>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              material.remaining_percentage > 50 
                                ? 'bg-green-500' 
                                : material.remaining_percentage > 25 
                                ? 'bg-yellow-500' 
                                : 'bg-red-500'
                            }`}
                            style={{ width: `${material.remaining_percentage}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {material.remaining_percentage.toFixed(1)}% preostalo
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            {materialsPerC4Dashboard.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                <p>Nema C4 dokumenata sa materijalima</p>
                <p className="text-sm">Dodajte ulazne dokumente da vidite FIFO praćenje ovde</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Brze akcije</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.name}
                onClick={action.action}
                className={`quick-action-button ${action.bgColor}`}
              >
                <Icon className={`h-5 w-5 ${action.color} mr-2`} />
                <span className="text-sm font-medium text-gray-700">{action.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;