export interface InvoiceItem {
  id: string;
  articleNumber: string;
  designation: string;
  quantity: number;
  unitPrice: number;
  logisticSurcharge: number;
  tvaRate: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  clientNumber: string;
  paymentMethod: string;
  dueDate: string;
  externalOrderNumber: string;
  orderDate: string;
  supplier: string;
  deliveryPoint: string;
  items: InvoiceItem[];
  companyName?: string;
  companyAddress?: string;
  companyCity?: string;
  companySiret?: string;
}

export interface TvaSummary {
  rate: number;
  baseHT: number;
  tvaAmount: number;
}
