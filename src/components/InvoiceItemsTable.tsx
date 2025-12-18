import { InvoiceItem } from "@/types/invoice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface InvoiceItemsTableProps {
  items: InvoiceItem[];
  onChange: (items: InvoiceItem[]) => void;
  readOnly?: boolean;
}

const TVA_RATES = [0, 5.5, 10, 20];

const InvoiceItemsTable = ({ items, onChange, readOnly = false }: InvoiceItemsTableProps) => {
  const addItem = () => {
    const newItem: InvoiceItem = {
      id: crypto.randomUUID(),
      articleNumber: "",
      designation: "",
      quantity: 1,
      unitPrice: 0,
      logisticSurcharge: 0,
      tvaRate: 20,
    };
    onChange([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const calculateNetUnitPrice = (item: InvoiceItem) => {
    return item.unitPrice + item.logisticSurcharge;
  };

  const calculateAmountHT = (item: InvoiceItem) => {
    return item.quantity * calculateNetUnitPrice(item);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  return (
    <div className="mb-6">
      <table className="invoice-table">
        <thead>
          <tr>
            <th className="w-20">N° Art</th>
            <th className="min-w-48">Désignation article</th>
            <th className="w-16 text-center">Qté</th>
            <th className="w-28 text-right">Prix Unitaire</th>
            <th className="w-28 text-right">Majoration logistique</th>
            <th className="w-28 text-right">Prix Net Unitaire HT</th>
            <th className="w-28 text-right">Montant HT</th>
            <th className="w-20 text-center">TVA %</th>
            {!readOnly && <th className="w-12 no-print"></th>}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                {readOnly ? (
                  item.articleNumber
                ) : (
                  <Input
                    value={item.articleNumber}
                    onChange={(e) => updateItem(item.id, "articleNumber", e.target.value)}
                    className="h-8 text-sm border-0 bg-transparent p-0"
                    placeholder="ART001"
                  />
                )}
              </td>
              <td>
                {readOnly ? (
                  item.designation
                ) : (
                  <Input
                    value={item.designation}
                    onChange={(e) => updateItem(item.id, "designation", e.target.value)}
                    className="h-8 text-sm border-0 bg-transparent p-0"
                    placeholder="Description de l'article"
                  />
                )}
              </td>
              <td className="text-center">
                {readOnly ? (
                  item.quantity
                ) : (
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                    className="h-8 text-sm border-0 bg-transparent p-0 text-center"
                  />
                )}
              </td>
              <td className="text-right">
                {readOnly ? (
                  formatCurrency(item.unitPrice)
                ) : (
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={item.unitPrice}
                    onChange={(e) => updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                    className="h-8 text-sm border-0 bg-transparent p-0 text-right"
                  />
                )}
              </td>
              <td className="text-right">
                {readOnly ? (
                  formatCurrency(item.logisticSurcharge)
                ) : (
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={item.logisticSurcharge}
                    onChange={(e) => updateItem(item.id, "logisticSurcharge", parseFloat(e.target.value) || 0)}
                    className="h-8 text-sm border-0 bg-transparent p-0 text-right"
                  />
                )}
              </td>
              <td className="text-right font-medium">
                {formatCurrency(calculateNetUnitPrice(item))}
              </td>
              <td className="text-right font-semibold">
                {formatCurrency(calculateAmountHT(item))}
              </td>
              <td className="text-center">
                {readOnly ? (
                  `${item.tvaRate}%`
                ) : (
                  <Select
                    value={item.tvaRate.toString()}
                    onValueChange={(value) => updateItem(item.id, "tvaRate", parseFloat(value))}
                  >
                    <SelectTrigger className="h-8 text-sm border-0 bg-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TVA_RATES.map((rate) => (
                        <SelectItem key={rate} value={rate.toString()}>
                          {rate}%
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </td>
              {!readOnly && (
                <td className="no-print">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              )}
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={readOnly ? 8 : 9} className="text-center text-muted-foreground py-8">
                Aucun article. {!readOnly && "Cliquez sur \"Ajouter un article\" pour commencer."}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {!readOnly && (
        <Button
          onClick={addItem}
          variant="outline"
          className="mt-4 no-print"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un article
        </Button>
      )}
    </div>
  );
};

export default InvoiceItemsTable;
