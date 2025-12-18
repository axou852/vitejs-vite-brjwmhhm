import { useState } from "react";
import { InvoiceData, InvoiceItem } from "@/types/invoice";
import InvoiceHeader from "./InvoiceHeader";
import InvoiceItemsTable from "./InvoiceItemsTable";
import InvoiceTotals from "./InvoiceTotals";
import { Button } from "@/components/ui/button";
import { Printer, Save, FileText, Eye, Edit } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const defaultInvoiceData: InvoiceData = {
  invoiceNumber: "",
  clientNumber: "",
  paymentMethod: "Virement bancaire",
  dueDate: "",
  externalOrderNumber: "",
  orderDate: new Date().toISOString().split("T")[0],
  supplier: "",
  deliveryPoint: "",
  items: [],
  companyName: "Votre Entreprise SARL",
  companyAddress: "123 Avenue du Commerce",
  companyCity: "75001 Paris, France",
  companySiret: "123 456 789 00010",
};

const InvoiceForm = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handleHeaderChange = (data: Partial<InvoiceData>) => {
    setInvoiceData((prev) => ({ ...prev, ...data }));
  };

  const handleItemsChange = (items: InvoiceItem[]) => {
    setInvoiceData((prev) => ({ ...prev, items }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    // Save to localStorage for now
    const invoices = JSON.parse(localStorage.getItem("invoices") || "[]");
    const existingIndex = invoices.findIndex(
      (inv: InvoiceData) => inv.invoiceNumber === invoiceData.invoiceNumber
    );

    if (existingIndex >= 0) {
      invoices[existingIndex] = invoiceData;
    } else {
      invoices.push(invoiceData);
    }

    localStorage.setItem("invoices", JSON.stringify(invoices));
    toast({
      title: "Facture sauvegardée",
      description: `La facture ${invoiceData.invoiceNumber || "sans numéro"} a été sauvegardée.`,
    });
  };

  const handleNewInvoice = () => {
    setInvoiceData({
      ...defaultInvoiceData,
      invoiceNumber: `FAC-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
      orderDate: new Date().toISOString().split("T")[0],
    });
    setIsPreviewMode(false);
    toast({
      title: "Nouvelle facture",
      description: "Une nouvelle facture a été créée.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Toolbar */}
      <div className="no-print sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">Logiciel de Facturation</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleNewInvoice}>
              <FileText className="h-4 w-4 mr-2" />
              Nouvelle facture
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPreviewMode(!isPreviewMode)}
            >
              {isPreviewMode ? (
                <>
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 mr-2" />
                  Aperçu
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
            <Button size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Imprimer
            </Button>
          </div>
        </div>
      </div>

      {/* Invoice Container */}
      <div className="max-w-5xl mx-auto p-6">
        <div className="invoice-container bg-card rounded-lg shadow-lg border border-border p-8">
          <InvoiceHeader
            data={invoiceData}
            onChange={handleHeaderChange}
            readOnly={isPreviewMode}
          />
          <InvoiceItemsTable
            items={invoiceData.items}
            onChange={handleItemsChange}
            readOnly={isPreviewMode}
          />
          <InvoiceTotals items={invoiceData.items} />
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;
