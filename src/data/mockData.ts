import { Material, Product, Normativ, IncomingDocument, IncomingDocumentItem, OutgoingDocument, OutgoingDocumentItem } from '../types';

export const mockMaterials: Material[] = [
  {
    id: 'MAT001',
    naziv: 'Čelik S355',
    zemlja_porekla: 'Srbija',
    jedinica_mere: 'kg',
    tarifni_broj: '7208.10.00'
  },
  {
    id: 'MAT002',
    naziv: 'Aluminijum 6061',
    zemlja_porekla: 'Nemačka',
    jedinica_mere: 'kg',
    tarifni_broj: '7601.10.00'
  },
  {
    id: 'MAT003',
    naziv: 'Bakarna žica',
    zemlja_porekla: 'Srbija',
    jedinica_mere: 'm',
    tarifni_broj: '7408.11.00'
  },
  {
    id: 'MAT004',
    naziv: 'Plastična masa PVC',
    zemlja_porekla: 'Italija',
    jedinica_mere: 'kg',
    tarifni_broj: '3904.10.00'
  },
  {
    id: 'MAT005',
    naziv: 'Guma sintetička',
    zemlja_porekla: 'Francuska',
    jedinica_mere: 'kg',
    tarifni_broj: '4002.20.00'
  },
  {
    id: 'MAT006',
    naziv: 'Mesingana šipka',
    zemlja_porekla: 'Poljska',
    jedinica_mere: 'kg',
    tarifni_broj: '7407.21.10'
  },
  {
    id: 'MAT007',
    naziv: 'Čelični lim pocinkovani',
    zemlja_porekla: 'Turska',
    jedinica_mere: 'm²',
    tarifni_broj: '7210.30.00'
  },
  {
    id: 'MAT008',
    naziv: 'Nehrđajući čelik AISI 304',
    zemlja_porekla: 'Španija',
    jedinica_mere: 'kg',
    tarifni_broj: '7219.11.00'
  },
  {
    id: 'MAT009',
    naziv: 'Pena poliuretanska',
    zemlja_porekla: 'Italija',
    jedinica_mere: 'kg',
    tarifni_broj: '3909.50.00'
  },
  {
    id: 'MAT010',
    naziv: 'Bakarna cev',
    zemlja_porekla: 'Bugarska',
    jedinica_mere: 'm',
    tarifni_broj: '7411.10.10'
  },
  {
    id: 'MAT011',
    naziv: 'Aluminijumska folija',
    zemlja_porekla: 'Mađarska',
    jedinica_mere: 'm²',
    tarifni_broj: '7607.11.00'
  },
  {
    id: 'MAT012',
    naziv: 'Guma nitrilna',
    zemlja_porekla: 'Češka',
    jedinica_mere: 'kg',
    tarifni_broj: '4002.59.00'
  },
  {
    id: 'MAT013',
    naziv: 'Pleksiglas ploča',
    zemlja_porekla: 'Austrija',
    jedinica_mere: 'm²',
    tarifni_broj: '3920.51.00'
  },
  {
    id: 'MAT014',
    naziv: 'Žica od prohroma',
    zemlja_porekla: 'Slovenija',
    jedinica_mere: 'kg',
    tarifni_broj: '7223.00.11'
  },
  {
    id: 'MAT015',
    naziv: 'Tekstilno platno',
    zemlja_porekla: 'Kina',
    jedinica_mere: 'm²',
    tarifni_broj: '5407.61.10'
  },
  {
    id: 'MAT016',
    naziv: 'Polikarbonatna ploča',
    zemlja_porekla: 'Italija',
    jedinica_mere: 'm²',
    tarifni_broj: '3921.90.20'
  },
  {
    id: 'MAT017',
    naziv: 'Olovo rafinisano',
    zemlja_porekla: 'Rumunija',
    jedinica_mere: 'kg',
    tarifni_broj: '7801.10.00'
  },
  {
    id: 'MAT018',
    naziv: 'Bronzana šipka',
    zemlja_porekla: 'Slovačka',
    jedinica_mere: 'kg',
    tarifni_broj: '7407.29.90'
  },
  {
    id: 'MAT019',
    naziv: 'Staklena vuna',
    zemlja_porekla: 'Srbija',
    jedinica_mere: 'm²',
    tarifni_broj: '7019.39.00'
  },
  {
    id: 'MAT020',
    naziv: 'Bitumenska traka',
    zemlja_porekla: 'Hrvatska',
    jedinica_mere: 'm²',
    tarifni_broj: '6807.10.00'
  }
];

export const mockProducts: Product[] = [
  {
    id: 'PRO001',
    naziv: 'Čelična konstrukcija A1',
    hs_code: '7308.90.99',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO002',
    naziv: 'Aluminijumski profil standardni',
    hs_code: '7610.10.00',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO003',
    naziv: 'Električni kabel 3x1.5',
    hs_code: '8544.42.90',
    jedinica_mere: 'm'
  },
  {
    id: 'PRO004',
    naziv: 'Plastični kontejner 120L',
    hs_code: '3923.30.00',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO005',
    naziv: 'Metalna vrata industrijska',
    hs_code: '7308.30.00',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO006',
    naziv: 'Panel od poliuretanske pene',
    hs_code: '3921.13.00',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO007',
    naziv: 'Prozor od PVC profila',
    hs_code: '3925.20.00',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO008',
    naziv: 'Pločica od pleksiglasa 5mm',
    hs_code: '3920.51.00',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO009',
    naziv: 'Ventilaciona cev pocinkovana',
    hs_code: '7306.30.00',
    jedinica_mere: 'm'
  },
  {
    id: 'PRO010',
    naziv: 'Rezervoar za vodu 1000L',
    hs_code: '7309.00.90',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO011',
    naziv: 'Aluminijumska roletna',
    hs_code: '7616.99.90',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO012',
    naziv: 'Izolaciona ploča od staklene vune',
    hs_code: '7019.39.00',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO013',
    naziv: 'Gumena zaptivka NBR',
    hs_code: '4016.93.00',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO014',
    naziv: 'Mesingani ventil 1/2"',
    hs_code: '8481.80.11',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO015',
    naziv: 'Bronzana bucha',
    hs_code: '7419.99.10',
    jedinica_mere: 'kom'
  },
  {
    id: 'PRO016',
    naziv: 'Olovna ploča za zaštitu',
    hs_code: '7804.11.00',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO017',
    naziv: 'Krovna bitumenska traka',
    hs_code: '6807.10.00',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO018',
    naziv: 'Nehrđajuća cev AISI 304',
    hs_code: '7306.40.20',
    jedinica_mere: 'm'
  },
  {
    id: 'PRO019',
    naziv: 'Polikarbonatna ploča 10mm',
    hs_code: '3921.90.20',
    jedinica_mere: 'm²'
  },
  {
    id: 'PRO020',
    naziv: 'Platno za cerade',
    hs_code: '5903.10.10',
    jedinica_mere: 'm²'
  }
];

export const mockNormativ: Normativ[] = [
  { proizvod_id: 'PRO001', materijal_id: 'MAT001', potrebna_kolicina: 50.00 },
  { proizvod_id: 'PRO001', materijal_id: 'MAT005', potrebna_kolicina: 2.50 },

  { proizvod_id: 'PRO002', materijal_id: 'MAT002', potrebna_kolicina: 25.50 },
  { proizvod_id: 'PRO002', materijal_id: 'MAT004', potrebna_kolicina: 3.00 },

  { proizvod_id: 'PRO003', materijal_id: 'MAT003', potrebna_kolicina: 100.00 },
  { proizvod_id: 'PRO003', materijal_id: 'MAT004', potrebna_kolicina: 10.00 },

  { proizvod_id: 'PRO004', materijal_id: 'MAT004', potrebna_kolicina: 15.75 },
  { proizvod_id: 'PRO004', materijal_id: 'MAT005', potrebna_kolicina: 5.25 },

  { proizvod_id: 'PRO005', materijal_id: 'MAT001', potrebna_kolicina: 80.00 },
  { proizvod_id: 'PRO005', materijal_id: 'MAT005', potrebna_kolicina: 4.00 },
  { proizvod_id: 'PRO005', materijal_id: 'MAT003', potrebna_kolicina: 10.00 },

  { proizvod_id: 'PRO006', materijal_id: 'MAT004', potrebna_kolicina: 20.00 },
  { proizvod_id: 'PRO006', materijal_id: 'MAT005', potrebna_kolicina: 7.50 },

  { proizvod_id: 'PRO007', materijal_id: 'MAT004', potrebna_kolicina: 12.00 },
  { proizvod_id: 'PRO007', materijal_id: 'MAT002', potrebna_kolicina: 8.00 },
  { proizvod_id: 'PRO007', materijal_id: 'MAT005', potrebna_kolicina: 3.00 },

  { proizvod_id: 'PRO008', materijal_id: 'MAT004', potrebna_kolicina: 5.00 },
  { proizvod_id: 'PRO008', materijal_id: 'MAT005', potrebna_kolicina: 1.00 },

  { proizvod_id: 'PRO009', materijal_id: 'MAT001', potrebna_kolicina: 10.00 },
  { proizvod_id: 'PRO009', materijal_id: 'MAT005', potrebna_kolicina: 1.50 },

  { proizvod_id: 'PRO010', materijal_id: 'MAT001', potrebna_kolicina: 60.00 },
  { proizvod_id: 'PRO010', materijal_id: 'MAT004', potrebna_kolicina: 12.00 },
  { proizvod_id: 'PRO010', materijal_id: 'MAT005', potrebna_kolicina: 6.00 },

  { proizvod_id: 'PRO011', materijal_id: 'MAT002', potrebna_kolicina: 18.00 },
  { proizvod_id: 'PRO011', materijal_id: 'MAT005', potrebna_kolicina: 2.00 },

  { proizvod_id: 'PRO012', materijal_id: 'MAT004', potrebna_kolicina: 25.00 },
  { proizvod_id: 'PRO012', materijal_id: 'MAT005', potrebna_kolicina: 4.00 },

  { proizvod_id: 'PRO013', materijal_id: 'MAT005', potrebna_kolicina: 0.50 },
  { proizvod_id: 'PRO013', materijal_id: 'MAT004', potrebna_kolicina: 0.20 },

  { proizvod_id: 'PRO014', materijal_id: 'MAT001', potrebna_kolicina: 1.50 },
  { proizvod_id: 'PRO014', materijal_id: 'MAT005', potrebna_kolicina: 0.30 },

  { proizvod_id: 'PRO015', materijal_id: 'MAT001', potrebna_kolicina: 1.20 },
  { proizvod_id: 'PRO015', materijal_id: 'MAT005', potrebna_kolicina: 0.25 },

  { proizvod_id: 'PRO016', materijal_id: 'MAT004', potrebna_kolicina: 20.00 },
  { proizvod_id: 'PRO016', materijal_id: 'MAT005', potrebna_kolicina: 3.00 },

  { proizvod_id: 'PRO017', materijal_id: 'MAT004', potrebna_kolicina: 15.00 },
  { proizvod_id: 'PRO017', materijal_id: 'MAT005', potrebna_kolicina: 2.50 },
  { proizvod_id: 'PRO017', materijal_id: 'MAT001', potrebna_kolicina: 5.00 },

  { proizvod_id: 'PRO018', materijal_id: 'MAT001', potrebna_kolicina: 12.00 },
  { proizvod_id: 'PRO018', materijal_id: 'MAT005', potrebna_kolicina: 1.50 },
  { proizvod_id: 'PRO018', materijal_id: 'MAT004', potrebna_kolicina: 2.00 },

  { proizvod_id: 'PRO019', materijal_id: 'MAT004', potrebna_kolicina: 10.00 },
  { proizvod_id: 'PRO019', materijal_id: 'MAT005', potrebna_kolicina: 1.50 },

  { proizvod_id: 'PRO020', materijal_id: 'MAT004', potrebna_kolicina: 8.00 },
  { proizvod_id: 'PRO020', materijal_id: 'MAT005', potrebna_kolicina: 1.20 },
  { proizvod_id: 'PRO020', materijal_id: 'MAT003', potrebna_kolicina: 3.00 }
];

export const mockIncomingDocuments: IncomingDocument[] = [
  {
    id: 1,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T001',
    broj_c4: 'C4-2024-001',
    datum: '2024-01-15',
    pdf_fajl: 'ulazni_dok_001.pdf',
    posiljalac_naziv: 'Metalac d.o.o.',
    posiljalac_grad: 'Gornji Milanovac',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 1000.00,
    vrednost_total: 125000.00,
    valuta: 'RSD',
    paritet: 'EXW'
  },
  {
    id: 2,
    tip_dokumenta: 'Uvozna deklaracija',
    broj_terminala: 'T002',
    broj_c4: 'C4-2024-002',
    datum: '2024-01-16',
    pdf_fajl: 'ulazni_dok_002.pdf',
    posiljalac_naziv: 'Aluminijum Trade GmbH',
    posiljalac_grad: 'München',
    posiljalac_drzava: 'Nemačka',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Nemačka',
    kolicina_total: 500.00,
    vrednost_total: 85000.00,
    valuta: 'EUR',
    paritet: 'CIF'
  },
  {
    id: 3,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T003',
    broj_c4: 'C4-2024-003',
    datum: '2024-01-17',
    pdf_fajl: 'ulazni_dok_003.pdf',
    posiljalac_naziv: 'Elektro materijali d.o.o.',
    posiljalac_grad: 'Novi Sad',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 300.00,
    vrednost_total: 45000.00,
    valuta: 'RSD',
    paritet: 'EXW'
  },
  {
    id: 4,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T004',
    broj_c4: 'C4-2024-004',
    datum: '2024-01-20',
    pdf_fajl: 'ulazni_dok_004.pdf',
    posiljalac_naziv: 'PVC Plastics S.p.A.',
    posiljalac_grad: 'Torino',
    posiljalac_drzava: 'Italija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Italija',
    kolicina_total: 200.00,
    vrednost_total: 25000.00,
    valuta: 'EUR',
    paritet: 'DAP'
  },
  {
    id: 5,
    tip_dokumenta: 'Uvozna deklaracija',
    broj_terminala: 'T005',
    broj_c4: 'C4-2024-005',
    datum: '2024-01-22',
    pdf_fajl: 'ulazni_dok_005.pdf',
    posiljalac_naziv: 'Rubber France SARL',
    posiljalac_grad: 'Paris',
    posiljalac_drzava: 'Francuska',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Francuska',
    kolicina_total: 150.00,
    vrednost_total: 18000.00,
    valuta: 'EUR',
    paritet: 'CIF'
  },
  {
    id: 6,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T006',
    broj_c4: 'C4-2024-006',
    datum: '2024-01-25',
    pdf_fajl: 'ulazni_dok_006.pdf',
    posiljalac_naziv: 'AluTech AG',
    posiljalac_grad: 'Berlin',
    posiljalac_drzava: 'Nemačka',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Nemačka',
    kolicina_total: 600.00,
    vrednost_total: 95000.00,
    valuta: 'EUR',
    paritet: 'CIF'
  },
  {
    id: 7,
    tip_dokumenta: 'Uvozna deklaracija',
    broj_terminala: 'T007',
    broj_c4: 'C4-2024-007',
    datum: '2024-01-27',
    pdf_fajl: 'ulazni_dok_007.pdf',
    posiljalac_naziv: 'Copper Co. Ltd.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 350.00,
    vrednost_total: 42000.00,
    valuta: 'RSD',
    paritet: 'EXW'
  },
  {
    id: 8,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T008',
    broj_c4: 'C4-2024-008',
    datum: '2024-01-29',
    pdf_fajl: 'ulazni_dok_008.pdf',
    posiljalac_naziv: 'Steel Works Ltd.',
    posiljalac_grad: 'Kragujevac',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 800.00,
    vrednost_total: 110000.00,
    valuta: 'RSD',
    paritet: 'EXW'
  },
  {
    id: 9,
    tip_dokumenta: 'Uvozna deklaracija',
    broj_terminala: 'T009',
    broj_c4: 'C4-2024-009',
    datum: '2024-01-31',
    pdf_fajl: 'ulazni_dok_009.pdf',
    posiljalac_naziv: 'PVC World GmbH',
    posiljalac_grad: 'Hamburg',
    posiljalac_drzava: 'Nemačka',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Nemačka',
    kolicina_total: 250.00,
    vrednost_total: 30000.00,
    valuta: 'EUR',
    paritet: 'CIF'
  },
  {
    id: 10,
    tip_dokumenta: 'Carinska deklaracija',
    broj_terminala: 'T010',
    broj_c4: 'C4-2024-010',
    datum: '2024-02-02',
    pdf_fajl: 'ulazni_dok_010.pdf',
    posiljalac_naziv: 'RubberTech d.o.o.',
    posiljalac_grad: 'Subotica',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Naša kompanija d.o.o.',
    primalac_pib: '123456789',
    primalac_mb: '987654321',
    primalac_grad: 'Beograd',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 400.00,
    vrednost_total: 50000.00,
    valuta: 'RSD',
    paritet: 'EXW'
  }
];

export const mockIncomingDocumentItems: IncomingDocumentItem[] = [
  // Dokument 1
  {
    id: 1,
    ulazni_dokument_id: 1,
    broj_fakture: 'FAK-001',
    redni_broj: 1,
    materijal_id: 'MAT001',
    kolicina: 1000,
    cena_po_jedinici: 125,
    ukupna_cena: 125000,
    dokazuje_poreklo: true
  },
  {
    id: 2,
    ulazni_dokument_id: 1,
    broj_fakture: 'FAK-001',
    redni_broj: 2,
    materijal_id: 'MAT005',
    kolicina: 500,
    cena_po_jedinici: 85,
    ukupna_cena: 42500,
    dokazuje_poreklo: true
  },

  // Dokument 2
  {
    id: 3,
    ulazni_dokument_id: 2,
    broj_fakture: 'INV-002',
    redni_broj: 1,
    materijal_id: 'MAT002',
    kolicina: 800,
    cena_po_jedinici: 150,
    ukupna_cena: 120000,
    dokazuje_poreklo: true
  },
  {
    id: 4,
    ulazni_dokument_id: 2,
    broj_fakture: 'INV-002',
    redni_broj: 2,
    materijal_id: 'MAT004',
    kolicina: 300,
    cena_po_jedinici: 95,
    ukupna_cena: 28500,
    dokazuje_poreklo: false
  },

  // Dokument 3
  {
    id: 5,
    ulazni_dokument_id: 3,
    broj_fakture: 'FAK-003',
    redni_broj: 1,
    materijal_id: 'MAT003',
    kolicina: 600,
    cena_po_jedinici: 140,
    ukupna_cena: 84000,
    dokazuje_poreklo: true
  },
  {
    id: 6,
    ulazni_dokument_id: 3,
    broj_fakture: 'FAK-003',
    redni_broj: 2,
    materijal_id: 'MAT007',
    kolicina: 200,
    cena_po_jedinici: 90,
    ukupna_cena: 18000,
    dokazuje_poreklo: false
  },

  // Dokument 4
  {
    id: 7,
    ulazni_dokument_id: 4,
    broj_fakture: 'FAK-004',
    redni_broj: 1,
    materijal_id: 'MAT006',
    kolicina: 300,
    cena_po_jedinici: 110,
    ukupna_cena: 33000,
    dokazuje_poreklo: true
  },
  {
    id: 8,
    ulazni_dokument_id: 4,
    broj_fakture: 'FAK-004',
    redni_broj: 2,
    materijal_id: 'MAT008',
    kolicina: 100,
    cena_po_jedinici: 200,
    ukupna_cena: 20000,
    dokazuje_poreklo: false
  },

  // Dokument 5
  {
    id: 9,
    ulazni_dokument_id: 5,
    broj_fakture: 'FAK-005',
    redni_broj: 1,
    materijal_id: 'MAT009',
    kolicina: 150,
    cena_po_jedinici: 95,
    ukupna_cena: 14250,
    dokazuje_poreklo: true
  },
  {
    id: 10,
    ulazni_dokument_id: 5,
    broj_fakture: 'FAK-005',
    redni_broj: 2,
    materijal_id: 'MAT010',
    kolicina: 250,
    cena_po_jedinici: 75,
    ukupna_cena: 18750,
    dokazuje_poreklo: false
  },

  // Dokument 6
  {
    id: 11,
    ulazni_dokument_id: 6,
    broj_fakture: 'FAK-006',
    redni_broj: 1,
    materijal_id: 'MAT011',
    kolicina: 200,
    cena_po_jedinici: 105,
    ukupna_cena: 21000,
    dokazuje_poreklo: true
  },
  {
    id: 12,
    ulazni_dokument_id: 6,
    broj_fakture: 'FAK-006',
    redni_broj: 2,
    materijal_id: 'MAT012',
    kolicina: 350,
    cena_po_jedinici: 80,
    ukupna_cena: 28000,
    dokazuje_poreklo: true
  },

  // Dokument 7
  {
    id: 13,
    ulazni_dokument_id: 7,
    broj_fakture: 'FAK-007',
    redni_broj: 1,
    materijal_id: 'MAT013',
    kolicina: 400,
    cena_po_jedinici: 115,
    ukupna_cena: 46000,
    dokazuje_poreklo: true
  },
  {
    id: 14,
    ulazni_dokument_id: 7,
    broj_fakture: 'FAK-007',
    redni_broj: 2,
    materijal_id: 'MAT014',
    kolicina: 100,
    cena_po_jedinici: 190,
    ukupna_cena: 19000,
    dokazuje_poreklo: false
  },

  // Dokument 8
  {
    id: 15,
    ulazni_dokument_id: 8,
    broj_fakture: 'FAK-008',
    redni_broj: 1,
    materijal_id: 'MAT015',
    kolicina: 220,
    cena_po_jedinici: 130,
    ukupna_cena: 28600,
    dokazuje_poreklo: true
  },
  {
    id: 16,
    ulazni_dokument_id: 8,
    broj_fakture: 'FAK-008',
    redni_broj: 2,
    materijal_id: 'MAT016',
    kolicina: 180,
    cena_po_jedinici: 145,
    ukupna_cena: 26100,
    dokazuje_poreklo: false
  },

  // Dokument 9
  {
    id: 17,
    ulazni_dokument_id: 9,
    broj_fakture: 'FAK-009',
    redni_broj: 1,
    materijal_id: 'MAT017',
    kolicina: 300,
    cena_po_jedinici: 155,
    ukupna_cena: 46500,
    dokazuje_poreklo: true
  },
  {
    id: 18,
    ulazni_dokument_id: 9,
    broj_fakture: 'FAK-009',
    redni_broj: 2,
    materijal_id: 'MAT018',
    kolicina: 120,
    cena_po_jedinici: 180,
    ukupna_cena: 21600,
    dokazuje_poreklo: false
  },

  // Dokument 10
  {
    id: 19,
    ulazni_dokument_id: 10,
    broj_fakture: 'FAK-010',
    redni_broj: 1,
    materijal_id: 'MAT019',
    kolicina: 250,
    cena_po_jedinici: 160,
    ukupna_cena: 40000,
    dokazuje_poreklo: true
  },
  {
    id: 20,
    ulazni_dokument_id: 10,
    broj_fakture: 'FAK-010',
    redni_broj: 2,
    materijal_id: 'MAT020',
    kolicina: 140,
    cena_po_jedinici: 175,
    ukupna_cena: 24500,
    dokazuje_poreklo: false
  }
];

export const mockOutgoingDocuments: OutgoingDocument[] = [
  {
    id: 1,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-001',
    datum: '2024-01-20',
    pdf_fajl: 'izlazni_dok_001.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Građevinska kompanija ABC',
    primalac_pib: '987654321',
    primalac_mb: '123456789',
    primalac_grad: 'Zagreb',
    zemlja_otpreme: 'Srbija',
    kolicina_total: 5,
    vrednost_total: 250000
  },
  {
    id: 2,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-002',
    datum: '2024-01-21',
    pdf_fajl: 'izlazni_dok_002.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Aluminijum Mont d.o.o.',
    primalac_pib: '456789123',
    primalac_mb: '789123456',
    primalac_grad: 'Ljubljana',
    zemlja_otpreme: 'Slovenija',
    kolicina_total: 10,
    vrednost_total: 150000
  },
  {
    id: 3,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-003',
    datum: '2024-01-22',
    pdf_fajl: 'izlazni_dok_003.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'ElektroServis d.o.o.',
    primalac_pib: '112233445',
    primalac_mb: '556677889',
    primalac_grad: 'Sarajevo',
    zemlja_otpreme: 'Bosna i Hercegovina',
    kolicina_total: 8,
    vrednost_total: 195000
  },
  {
    id: 4,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-004',
    datum: '2024-01-23',
    pdf_fajl: 'izlazni_dok_004.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'EnergoTech d.o.o.',
    primalac_pib: '998877665',
    primalac_mb: '112233778',
    primalac_grad: 'Podgorica',
    zemlja_otpreme: 'Crna Gora',
    kolicina_total: 12,
    vrednost_total: 220000
  },
  {
    id: 5,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-005',
    datum: '2024-01-24',
    pdf_fajl: 'izlazni_dok_005.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Makedonski Gradnja d.o.o.',
    primalac_pib: '554433221',
    primalac_mb: '667788990',
    primalac_grad: 'Skoplje',
    zemlja_otpreme: 'Severna Makedonija',
    kolicina_total: 7,
    vrednost_total: 175000
  },
  {
    id: 6,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-006',
    datum: '2024-01-25',
    pdf_fajl: 'izlazni_dok_006.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'BalkanTech d.o.o.',
    primalac_pib: '334455667',
    primalac_mb: '778899001',
    primalac_grad: 'Tirana',
    zemlja_otpreme: 'Albanija',
    kolicina_total: 9,
    vrednost_total: 200000
  },
  {
    id: 7,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-007',
    datum: '2024-01-26',
    pdf_fajl: 'izlazni_dok_007.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'TechnoBuild AG',
    primalac_pib: '223344556',
    primalac_mb: '667788112',
    primalac_grad: 'Sofija',
    zemlja_otpreme: 'Bugarska',
    kolicina_total: 6,
    vrednost_total: 180000
  },
  {
    id: 8,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-008',
    datum: '2024-01-27',
    pdf_fajl: 'izlazni_dok_008.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Elektro Inženjering d.o.o.',
    primalac_pib: '445566778',
    primalac_mb: '889900112',
    primalac_grad: 'Bukurešt',
    zemlja_otpreme: 'Rumunija',
    kolicina_total: 4,
    vrednost_total: 160000
  },
  {
    id: 9,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-009',
    datum: '2024-01-28',
    pdf_fajl: 'izlazni_dok_009.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'SteelWorks Kft.',
    primalac_pib: '556677889',
    primalac_mb: '990011223',
    primalac_grad: 'Budimpešta',
    zemlja_otpreme: 'Mađarska',
    kolicina_total: 11,
    vrednost_total: 230000
  },
  {
    id: 10,
    tip_dokumenta: 'Izvozna deklaracija',
    broj_c1: 'C1-2024-010',
    datum: '2024-01-29',
    pdf_fajl: 'izlazni_dok_010.pdf',
    posiljalac_naziv: 'Naša kompanija d.o.o.',
    posiljalac_grad: 'Beograd',
    posiljalac_drzava: 'Srbija',
    primalac_naziv: 'Montage AG',
    primalac_pib: '667788990',
    primalac_mb: '112233445',
    primalac_grad: 'Beč',
    zemlja_otpreme: 'Austrija',
    kolicina_total: 3,
    vrednost_total: 120000
  }
];

export const mockOutgoingDocumentItems: OutgoingDocumentItem[] = [
  {
    id: 1,
    izlazni_dokument_id: 1,
    redni_broj: 1,
    proizvod_id: 'PRO001',
    kolicina: 3,
    jedinica_mere: 'kom',
    cena: 50000,
    total_cena: 150000,
    dokazuje_poreklo: true
  },
  {
    id: 2,
    izlazni_dokument_id: 1,
    redni_broj: 2,
    proizvod_id: 'PRO003',
    kolicina: 2,
    jedinica_mere: 'm',
    cena: 50000,
    total_cena: 100000,
    dokazuje_poreklo: true
  },
  {
    id: 3,
    izlazni_dokument_id: 2,
    redni_broj: 1,
    proizvod_id: 'PRO002',
    kolicina: 10,
    jedinica_mere: 'kom',
    cena: 15000,
    total_cena: 150000,
    dokazuje_poreklo: true
  },
  {
    id: 4,
    izlazni_dokument_id: 3,
    redni_broj: 1,
    proizvod_id: 'PRO004',
    kolicina: 5,
    jedinica_mere: 'kom',
    cena: 20000,
    total_cena: 100000,
    dokazuje_poreklo: false
  },
  {
    id: 5,
    izlazni_dokument_id: 3,
    redni_broj: 2,
    proizvod_id: 'PRO005',
    kolicina: 3,
    jedinica_mere: 'kom',
    cena: 30000,
    total_cena: 90000,
    dokazuje_poreklo: true
  },
  {
    id: 6,
    izlazni_dokument_id: 4,
    redni_broj: 1,
    proizvod_id: 'PRO006',
    kolicina: 6,
    jedinica_mere: 'kom',
    cena: 22000,
    total_cena: 132000,
    dokazuje_poreklo: true
  },
  {
    id: 7,
    izlazni_dokument_id: 4,
    redni_broj: 2,
    proizvod_id: 'PRO007',
    kolicina: 6,
    jedinica_mere: 'kom',
    cena: 15000,
    total_cena: 88000,
    dokazuje_poreklo: true
  },
  {
    id: 8,
    izlazni_dokument_id: 5,
    redni_broj: 1,
    proizvod_id: 'PRO008',
    kolicina: 4,
    jedinica_mere: 'kom',
    cena: 40000,
    total_cena: 160000,
    dokazuje_poreklo: true
  },
  {
    id: 9,
    izlazni_dokument_id: 5,
    redni_broj: 2,
    proizvod_id: 'PRO009',
    kolicina: 3,
    jedinica_mere: 'kom',
    cena: 5000,
    total_cena: 15000,
    dokazuje_poreklo: false
  },
  {
    id: 10,
    izlazni_dokument_id: 6,
    redni_broj: 1,
    proizvod_id: 'PRO010',
    kolicina: 4,
    jedinica_mere: 'kom',
    cena: 50000,
    total_cena: 200000,
    dokazuje_poreklo: true
  },
  {
    id: 11,
    izlazni_dokument_id: 6,
    redni_broj: 2,
    proizvod_id: 'PRO011',
    kolicina: 5,
    jedinica_mere: 'kom',
    cena: 20000,
    total_cena: 100000,
    dokazuje_poreklo: false
  },
  {
    id: 12,
    izlazni_dokument_id: 7,
    redni_broj: 1,
    proizvod_id: 'PRO012',
    kolicina: 2,
    jedinica_mere: 'kom',
    cena: 60000,
    total_cena: 120000,
    dokazuje_poreklo: true
  },
  {
    id: 13,
    izlazni_dokument_id: 7,
    redni_broj: 2,
    proizvod_id: 'PRO013',
    kolicina: 4,
    jedinica_mere: 'kom',
    cena: 15000,
    total_cena: 60000,
    dokazuje_poreklo: true
  },
  {
    id: 14,
    izlazni_dokument_id: 8,
    redni_broj: 1,
    proizvod_id: 'PRO014',
    kolicina: 3,
    jedinica_mere: 'kom',
    cena: 40000,
    total_cena: 120000,
    dokazuje_poreklo: false
  },
  {
    id: 15,
    izlazni_dokument_id: 8,
    redni_broj: 2,
    proizvod_id: 'PRO015',
    kolicina: 1,
    jedinica_mere: 'kom',
    cena: 40000,
    total_cena: 40000,
    dokazuje_poreklo: true
  },
  {
    id: 16,
    izlazni_dokument_id: 9,
    redni_broj: 1,
    proizvod_id: 'PRO016',
    kolicina: 6,
    jedinica_mere: 'kom',
    cena: 30000,
    total_cena: 180000,
    dokazuje_poreklo: true
  },
  {
    id: 17,
    izlazni_dokument_id: 9,
    redni_broj: 2,
    proizvod_id: 'PRO017',
    kolicina: 5,
    jedinica_mere: 'kom',
    cena: 10000,
    total_cena: 50000,
    dokazuje_poreklo: false
  },
  {
    id: 18,
    izlazni_dokument_id: 10,
    redni_broj: 1,
    proizvod_id: 'PRO018',
    kolicina: 2,
    jedinica_mere: 'kom',
    cena: 50000,
    total_cena: 100000,
    dokazuje_poreklo: true
  },
  {
    id: 19,
    izlazni_dokument_id: 10,
    redni_broj: 2,
    proizvod_id: 'PRO019',
    kolicina: 1,
    jedinica_mere: 'kom',
    cena: 20000,
    total_cena: 20000,
    dokazuje_poreklo: true
  },
  {
    id: 20,
    izlazni_dokument_id: 10,
    redni_broj: 3,
    proizvod_id: 'PRO020',
    kolicina: 1,
    jedinica_mere: 'kom',
    cena: 10000,
    total_cena: 10000,
    dokazuje_poreklo: false
  }
];