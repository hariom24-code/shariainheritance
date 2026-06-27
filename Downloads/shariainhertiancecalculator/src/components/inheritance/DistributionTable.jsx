import React from 'react';

const AEDAmount = ({ v }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
    <span style={{ fontSize: '0.75em', fontWeight: 700, color: '#C8956C', letterSpacing: '0.05em' }}>AED</span>
    {Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
  </span>
);

const formatAED = (v) =>
  `${Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function DistributionTable({ distribution, netEstate, grossEstate, debts, funeralExpenses }) {
  return (
    <div>
      {/* Estate Summary */}
      <div className="rounded-xl p-5 mb-6 border" style={{ background: 'linear-gradient(135deg, #E0F2F1, #F0F9FA)', borderColor: '#83C5BE' }}>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#1A3A3D' }}>Estate Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span style={{ color: '#006D77' }}>Gross Estate</span>
            <span className="font-semibold" style={{ color: '#1A3A3D' }}><AEDAmount v={grossEstate} /></span>
          </div>
          <div className="flex justify-between text-sm">
            <span style={{ color: '#006D77' }}>Less: Debts</span>
            <span className="font-semibold text-red-600">– <AEDAmount v={debts} /></span>
          </div>
          <div className="flex justify-between text-sm">
            <span style={{ color: '#006D77' }}>Less: Funeral Expenses</span>
            <span className="font-semibold text-red-600">– <AEDAmount v={funeralExpenses} /></span>
          </div>
          <div className="h-px my-2" style={{ background: '#83C5BE' }} />
          <div className="flex justify-between">
            <span className="font-bold text-base" style={{ color: '#1A3A3D' }}>Net Distributable Estate</span>
            <span className="font-bold text-base" style={{ color: '#1A3A3D' }}><AEDAmount v={netEstate} /></span>
          </div>
        </div>
      </div>

      {/* Distribution Table */}
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: '#e5e7eb' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#006D77' }}>
              <th className="px-4 py-3.5 text-left font-semibold text-xs uppercase tracking-wider" style={{ color: '#C8956C' }}>Heir</th>
              <th className="px-4 py-3.5 text-center font-semibold text-xs uppercase tracking-wider hidden sm:table-cell" style={{ color: '#C8956C' }}>Share</th>
              <th className="px-4 py-3.5 text-center font-semibold text-xs uppercase tracking-wider" style={{ color: '#C8956C' }}>%</th>
              <th className="px-4 py-3.5 text-right font-semibold text-xs uppercase tracking-wider" style={{ color: '#C8956C' }}>Amount (AED)</th>
            </tr>
          </thead>
          <tbody>
            {distribution.map((row, i) => (
              <tr
                key={i}
                className="border-b transition-colors"
                style={{
                  background: i % 2 === 0 ? '#ffffff' : '#F0F9FA',
                  borderColor: '#f0f0f0'
                }}
              >
                <td className="px-4 py-3.5 font-semibold" style={{ color: '#1A3A3D' }}>
                  {row.heir}
                </td>
                <td className="px-4 py-3.5 text-center hidden sm:table-cell" style={{ color: '#6b7280' }}>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-medium" style={{ background: '#fefce8', color: '#92400e', border: '1px solid #fde68a' }}>
                    {row.fraction || '—'}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-center font-bold" style={{ color: '#C8956C' }}>
                  {row.percentage}%
                </td>
                <td className="px-4 py-3.5 text-right font-bold" style={{ color: '#4A4A4A' }}>
                  <AEDAmount v={row.amount} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background: '#E0F2F1', borderTop: '2px solid #006D77' }}>
              <td className="px-4 py-3.5 font-bold text-xs uppercase tracking-wider" style={{ color: '#1A3A3D' }} colSpan={2}>Total</td>
              <td className="px-4 py-3.5 text-center font-bold" style={{ color: '#1A3A3D' }}>
                {distribution.reduce((s, r) => s + parseFloat(r.percentage), 0).toFixed(2)}%
              </td>
              <td className="px-4 py-3.5 text-right font-bold" style={{ color: '#1A3A3D' }}>
                <AEDAmount v={distribution.reduce((s, r) => s + r.amount, 0)} />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>


    </div>
  );
}