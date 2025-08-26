export interface Material {
  id: string; // varchar(50) - custom code
  naziv: string;
  zemlja_porekla: string;
  jedinica_mere: string;
  tarifni_broj: string;
}

export interface Product {
  id: string; // varchar(50) - custom code
  naziv: string;
  hs_code: string;
  jedinica_mere: string;
}

export interface Normativ {
  proizvod_id: string;
  materijal_id: string;
  potrebna_kolicina: number; // decimal(10,2)
}

export interface IncomingDocument {
  id: number; // auto increment
  tip_dokumenta: string;
  broj_terminala: string;
  broj_c4: string;
  datum: string; // date
  pdf_fajl: string;
  posiljalac_naziv: string;
  posiljalac_grad: string;
  posiljalac_drzava: string;
  primalac_naziv: string;
  primalac_pib: string;
  primalac_mb: string;
  primalac_grad: string;
  zemlja_otpreme: string;
  kolicina_total: number; // decimal(10,2)
  vrednost_total: number; // decimal(10,2)
  valuta: string; // char(3)
  paritet: string; // char(3)
}

export interface IncomingDocumentItem {
  id: number; // auto increment
  ulazni_dokument_id: number; // FK
  broj_fakture: string;
  redni_broj: number;
  materijal_id: string;
  kolicina: number; // decimal(10,2)
  cena_po_jedinici: number; // decimal(10,2)
  ukupna_cena: number; // decimal(10,2)
  dokazuje_poreklo: boolean;
}

export interface OutgoingDocument {
  id: number; // auto increment
  tip_dokumenta: string;
  broj_c1: string;
  datum: string; // date
  pdf_fajl: string;
  posiljalac_naziv: string;
  posiljalac_grad: string;
  posiljalac_drzava: string;
  primalac_naziv: string;
  primalac_pib: string;
  primalac_mb: string;
  primalac_grad: string;
  zemlja_otpreme: string;
  kolicina_total: number; // decimal(10,2)
  vrednost_total: number; // decimal(10,2)
}

export interface OutgoingDocumentItem {
  id: number; // auto increment
  izlazni_dokument_id: number; // FK
  redni_broj: number;
  proizvod_id: string;
  kolicina: number; // decimal(10,2)
  jedinica_mere: string; // derived from Product
  cena: number; // decimal(10,2)
  total_cena: number; // decimal(10,2)
  dokazuje_poreklo: boolean; // derived from materials in normativ
}