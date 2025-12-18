import { InvoiceData } from "@/types/invoice";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface InvoiceHeaderProps {
  data: InvoiceData;
  onChange: (data: Partial<InvoiceData>) => void;
  readOnly?: boolean;
}

const InvoiceHeader = ({ data, onChange, readOnly = false }: InvoiceHeaderProps) => {
  const handleChange = (field: keyof InvoiceData, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="mb-6">
      {/* DUPLICATA + FACTURE Header */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <div className="text-xs text-muted-foreground mb-1 font-medium tracking-wider">DUPLICATA</div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">FACTURE</h1>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">{data.companyName || "Votre Entreprise"}</div>
          <div className="text-xs text-muted-foreground">{data.companyAddress || "123 Rue de Commerce"}</div>
          <div className="text-xs text-muted-foreground">{data.companyCity || "75001 Paris"}</div>
          {data.companySiret && (
            <div className="text-xs text-muted-foreground mt-1">SIRET: {data.companySiret}</div>
          )}
        </div>
      </div>

      {/* Invoice Details Grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-3 bg-card p-4 rounded-lg border border-border">
        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">Facture n° :</Label>
          {readOnly ? (
            <span className="text-sm font-semibold">{data.invoiceNumber}</span>
          ) : (
            <Input
              value={data.invoiceNumber}
              onChange={(e) => handleChange("invoiceNumber", e.target.value)}
              className="h-8 text-sm"
              placeholder="FAC-2024-001"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">Fournisseur :</Label>
          {readOnly ? (
            <span className="text-sm">{data.supplier}</span>
          ) : (
            <Input
              value={data.supplier}
              onChange={(e) => handleChange("supplier", e.target.value)}
              className="h-8 text-sm"
              placeholder="Nom du fournisseur"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">N° Client :</Label>
          {readOnly ? (
            <span className="text-sm">{data.clientNumber}</span>
          ) : (
            <Input
              value={data.clientNumber}
              onChange={(e) => handleChange("clientNumber", e.target.value)}
              className="h-8 text-sm"
              placeholder="CLI-001"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">Point de livraison :</Label>
          {readOnly ? (
            <span className="text-sm">{data.deliveryPoint}</span>
          ) : (
            <Input
              value={data.deliveryPoint}
              onChange={(e) => handleChange("deliveryPoint", e.target.value)}
              className="h-8 text-sm"
              placeholder="Adresse de livraison"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">Mode règlement :</Label>
          {readOnly ? (
            <span className="text-sm">{data.paymentMethod}</span>
          ) : (
            <Input
              value={data.paymentMethod}
              onChange={(e) => handleChange("paymentMethod", e.target.value)}
              className="h-8 text-sm"
              placeholder="Virement bancaire"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">N° cde externe :</Label>
          {readOnly ? (
            <span className="text-sm">{data.externalOrderNumber}</span>
          ) : (
            <Input
              value={data.externalOrderNumber}
              onChange={(e) => handleChange("externalOrderNumber", e.target.value)}
              className="h-8 text-sm"
              placeholder="CMD-EXT-001"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">Échéance :</Label>
          {readOnly ? (
            <span className="text-sm">{data.dueDate}</span>
          ) : (
            <Input
              type="date"
              value={data.dueDate}
              onChange={(e) => handleChange("dueDate", e.target.value)}
              className="h-8 text-sm"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium text-muted-foreground w-32 shrink-0">en date du :</Label>
          {readOnly ? (
            <span className="text-sm">{data.orderDate}</span>
          ) : (
            <Input
              type="date"
              value={data.orderDate}
              onChange={(e) => handleChange("orderDate", e.target.value)}
              className="h-8 text-sm"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceHeader;
