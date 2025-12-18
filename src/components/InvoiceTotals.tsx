import { InvoiceItem, TvaSummary } from "@/types/invoice";

interface InvoiceTotalsProps {
  items: InvoiceItem[];
}

const InvoiceTotals = ({ items }: InvoiceTotalsProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  // Calculate TVA summaries by rate
  const tvaSummaries: TvaSummary[] = items.reduce((acc, item) => {
    const netUnitPrice = item.unitPrice + item.logisticSurcharge;
    const amountHT = item.quantity * netUnitPrice;
    const tvaAmount = amountHT * (item.tvaRate / 100);

    const existing = acc.find((s) => s.rate === item.tvaRate);
    if (existing) {
      existing.baseHT += amountHT;
      existing.tvaAmount += tvaAmount;
    } else {
      acc.push({
        rate: item.tvaRate,
        baseHT: amountHT,
        tvaAmount: tvaAmount,
      });
    }
    return acc;
  }, [] as TvaSummary[]);

  // Sort by rate
  tvaSummaries.sort((a, b) => a.rate - b.rate);

  // Calculate totals
  const totalHT = tvaSummaries.reduce((sum, s) => sum + s.baseHT, 0);
  const totalTVA = tvaSummaries.reduce((sum, s) => sum + s.tvaAmount, 0);
  const totalTTC = totalHT + totalTVA;

  return (
    <div className="flex justify-between gap-8 mt-6">
      {/* TVA Summary Table */}
      <div className="flex-1">
        <table className="w-full max-w-md border border-border rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-muted">
              <th className="text-left text-xs font-semibold py-2 px-3 text-muted-foreground uppercase tracking-wide">Taux TVA</th>
              <th className="text-right text-xs font-semibold py-2 px-3 text-muted-foreground uppercase tracking-wide">Base HT</th>
              <th className="text-right text-xs font-semibold py-2 px-3 text-muted-foreground uppercase tracking-wide">Montant TVA</th>
            </tr>
          </thead>
          <tbody>
            {tvaSummaries.map((summary) => (
              <tr key={summary.rate} className="border-t border-border">
                <td className="py-2 px-3 text-sm">{summary.rate}%</td>
                <td className="py-2 px-3 text-sm text-right">{formatCurrency(summary.baseHT)}</td>
                <td className="py-2 px-3 text-sm text-right">{formatCurrency(summary.tvaAmount)}</td>
              </tr>
            ))}
            {tvaSummaries.length === 0 && (
              <tr className="border-t border-border">
                <td colSpan={3} className="py-2 px-3 text-sm text-center text-muted-foreground">
                  Aucun article
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Legal mentions */}
        <div className="mt-4 text-xs text-muted-foreground space-y-1">
          <p>Taux de pénalité pour retard de paiement : 8,28 %</p>
          <p>En cas de retard de paiement : Indemnité forfaitaire de 40 euros</p>
          <p>Pas d'escompte pour paiement anticipé sauf conditions particulières</p>
        </div>
      </div>

      {/* Totals */}
      <div className="w-72">
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="flex justify-between items-center py-3 px-4 border-b border-border">
            <span className="text-sm text-muted-foreground">Total HT en EUR</span>
            <span className="text-sm font-semibold">{formatCurrency(totalHT)}</span>
          </div>
          <div className="flex justify-between items-center py-3 px-4 border-b border-border">
            <span className="text-sm text-muted-foreground">Total TVA en EUR</span>
            <span className="text-sm font-semibold">{formatCurrency(totalTVA)}</span>
          </div>
          <div className="flex justify-between items-center py-3 px-4 border-b border-border bg-muted">
            <span className="text-sm font-medium">Montant TTC</span>
            <span className="text-base font-bold">{formatCurrency(totalTTC)}</span>
          </div>
          <div className="flex justify-between items-center py-4 px-4 bg-primary text-primary-foreground">
            <span className="text-sm font-semibold">Net à payer</span>
            <span className="text-lg font-bold">{formatCurrency(totalTTC)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTotals;
