import React, { useState } from 'react';
import { Download, Mail, Loader2, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { jsPDF } from 'jspdf';

const formatAED = (v) =>
  `AED ${Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function buildPDF({ distribution, netEstate, grossEstate, debts, funeralExpenses, deceasedGender }) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();   // 210mm
  const pageH = doc.internal.pageSize.getHeight();  // 297mm

  // ── Render entire page as a single flat canvas (no selectable objects) ──
  const DPI = 150;
  const MM_TO_PX = DPI / 25.4;
  const cW = Math.round(pageW * MM_TO_PX);
  const cH = Math.round(pageH * MM_TO_PX);

  const canvas = document.createElement('canvas');
  canvas.width = cW;
  canvas.height = cH;
  const ctx = canvas.getContext('2d');

  const px = (mm) => mm * MM_TO_PX;

  // Load logo for watermark
  const logoImg = await loadImage('https://media.base44.com/images/public/6a3d52ada8a16296b43fe549/15856076b_LOGO.jpeg');

  // ── White background ──
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, cW, cH);

  // ── Header gradient ──
  const headerH = px(50);
  const grad = ctx.createLinearGradient(0, 0, cW, headerH);
  grad.addColorStop(0, '#1A3A3D');
  grad.addColorStop(0.5, '#006D77');
  grad.addColorStop(1, '#1A3A3D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, cW, headerH);

  // Gold accent bar at bottom of header
  const barH = px(2.5);
  ctx.fillStyle = '#C8956C';
  ctx.fillRect(0, headerH - barH, cW, barH);

  // Header text — tightly packed, matching app header
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const hCx = cW / 2;
  const line1Y = headerH * 0.35;
  const line2Y = headerH * 0.60;
  const line3Y = headerH * 0.80;

  ctx.fillStyle = '#C8956C';
  ctx.font = `bold ${px(8)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NOOR AL DUNIA', hCx, line1Y);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e8dfc4';
  ctx.font = `bold ${px(3.3)}px Arial, sans-serif`;
  ctx.fillText('SHARIA INHERITANCE CALCULATOR REPORT', hCx, line2Y);

  ctx.fillStyle = '#83C5BE';
  ctx.font = `${px(2.6)}px Arial, sans-serif`;
  ctx.fillText('BASED ON SUNNI ISLAMIC JURISPRUDENCE', hCx, line3Y);

  // ── Date line ──
  const margin = px(18);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#646464';
  ctx.font = `${px(3)}px Arial, sans-serif`;
  const dateStr = new Date().toLocaleDateString('en-AE', { day: 'numeric', month: 'long', year: 'numeric' });
  ctx.fillText(`Date of Calculation: ${dateStr}`, margin, px(58));
  ctx.textAlign = 'right';
  ctx.fillText(`Gender of Deceased: ${deceasedGender === 'male' ? 'Male' : 'Female'}`, cW - margin, px(58));

  // ── Estate Summary box ──
  const boxX = margin;
  const boxY = px(64);
  const boxW = cW - margin * 2;
  const boxH = px(38);
  ctx.fillStyle = '#E0F2F1';
  ctx.strokeStyle = '#83C5BE';
  ctx.lineWidth = px(0.3);
  roundRect(ctx, boxX, boxY, boxW, boxH, px(3));
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#1A3A3D';
  ctx.font = `bold ${px(3.2)}px Arial, sans-serif`;
  ctx.fillText('ESTATE SUMMARY', boxX + px(5), boxY + px(9));

  const summaryRows = [
    ['Gross Estate', formatAED(grossEstate)],
    ['Less: Debts', `– ${formatAED(debts)}`],
    ['Less: Funeral Expenses', `– ${formatAED(funeralExpenses)}`],
    ['Net Distributable Estate', formatAED(netEstate)],
  ];
  let sy = boxY + px(16);
  summaryRows.forEach(([label, value], i) => {
    ctx.font = i === 3 ? `bold ${px(3)}px Arial, sans-serif` : `${px(3)}px Arial, sans-serif`;
    ctx.fillStyle = i === 3 ? '#1A3A3D' : '#006D77';
    ctx.textAlign = 'left';
    ctx.fillText(label, boxX + px(5), sy);
    ctx.textAlign = 'right';
    ctx.fillText(value, cW - margin - px(5), sy);
    if (i === 2) {
      ctx.strokeStyle = '#83C5BE';
      ctx.lineWidth = px(0.25);
      ctx.beginPath();
      ctx.moveTo(boxX + px(5), sy + px(2));
      ctx.lineTo(cW - margin - px(5), sy + px(2));
      ctx.stroke();
    }
    sy += px(7);
  });

  // ── Distribution Table ──
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1A3A3D';
  ctx.font = `bold ${px(3.8)}px Arial, sans-serif`;
  ctx.fillText('INHERITANCE DISTRIBUTION', margin, px(110));

  const colX = [margin, margin + px(55), margin + px(93), margin + px(121)];
  const tableW = cW - margin * 2;
  const rowH = px(8);
  let ty = px(114);

  // Table header row
  ctx.fillStyle = '#006D77';
  ctx.fillRect(margin, ty, tableW, rowH);
  ctx.fillStyle = '#C8956C';
  ctx.font = `bold ${px(2.8)}px Arial, sans-serif`;
  ctx.textBaseline = 'middle';
  ['Heir', 'Share', '%', 'Amount (AED)'].forEach((h, i) => {
    ctx.textAlign = 'left';
    ctx.fillText(h, colX[i] + px(2), ty + rowH / 2);
  });
  ty += rowH;

  // Table body rows
  distribution.forEach((r, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#F0F9FA';
    ctx.fillRect(margin, ty, tableW, rowH);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1A3A3D';
    ctx.font = `bold ${px(3)}px Arial, sans-serif`;
    ctx.fillText(r.heir, colX[0] + px(2), ty + rowH / 2);

    ctx.fillStyle = '#006D77';
    ctx.font = `${px(3)}px Arial, sans-serif`;
    ctx.fillText(r.fraction || '—', colX[1] + px(2), ty + rowH / 2);

    ctx.fillStyle = '#C8956C';
    ctx.font = `bold ${px(3)}px Arial, sans-serif`;
    ctx.fillText(`${r.percentage}%`, colX[2] + px(2), ty + rowH / 2);

    ctx.fillStyle = '#1A3A3D';
    ctx.font = `${px(3)}px Arial, sans-serif`;
    ctx.fillText(formatAED(r.amount), colX[3] + px(2), ty + rowH / 2);

    ty += rowH;
  });

  // Table footer row
  ctx.fillStyle = '#E0F2F1';
  ctx.strokeStyle = '#006D77';
  ctx.lineWidth = px(0.4);
  ctx.fillRect(margin, ty, tableW, rowH);
  ctx.strokeRect(margin, ty, tableW, rowH);
  ctx.fillStyle = '#1A3A3D';
  ctx.font = `bold ${px(3)}px Arial, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText('Total', colX[0] + px(2), ty + rowH / 2);
  ctx.fillText(`${distribution.reduce((s, r) => s + parseFloat(r.percentage), 0).toFixed(2)}%`, colX[2] + px(2), ty + rowH / 2);
  ctx.fillText(formatAED(distribution.reduce((s, r) => s + r.amount, 0)), colX[3] + px(2), ty + rowH / 2);

  // ── Footer bar ──
  const footerH = px(18);
  ctx.fillStyle = '#1A3A3D';
  ctx.fillRect(0, cH - footerH, cW, footerH);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#83C5BE';
  ctx.font = `${px(2.6)}px Arial, sans-serif`;
  ctx.fillText('www.noorconveyancing.com  ·  moona@noorconveyancing.com  ·  +971 50 2333780', cW / 2, cH - footerH + px(6));
  ctx.font = `${px(2.3)}px Arial, sans-serif`;
  ctx.fillText('This calculator is for informational purposes only and should not be relied upon as legal or religious advice.', cW / 2, cH - footerH + px(11));
  ctx.fillStyle = '#C8956C';
  ctx.font = `${px(2)}px Arial, sans-serif`;
  ctx.fillText(`© ${new Date().getFullYear()} Noor Al Dunia | Noor Conveyancing. UAE Sharia Inheritance Calculator.`, cW / 2, cH - footerH + px(16));

  // ── Watermark logo (drawn ON TOP of content for visibility) ──
  if (logoImg) {
    const wmW = px(100);
    const wmH = (logoImg.naturalHeight / logoImg.naturalWidth) * wmW;
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.drawImage(logoImg, (cW - wmW) / 2, (cH - wmH) / 2, wmW, wmH);
    ctx.restore();
  }

  // ── Flatten entire page into PDF as single image ──
  const pageDataUrl = canvas.toDataURL('image/jpeg', 0.95);
  doc.addImage(pageDataUrl, 'JPEG', 0, 0, pageW, pageH);

  return doc;
}

// Helper: draw rounded rect path
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function ReportActions({ distribution, netEstate, grossEstate, debts, funeralExpenses, deceasedGender }) {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleDownload = async () => {
    const doc = await buildPDF({ distribution, netEstate, grossEstate, debts, funeralExpenses, deceasedGender });
    doc.save(`NoorAlDunia_Inheritance_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const handleEmail = async () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSending(true);
    try {
      await base44.functions.invoke('sendInheritanceReport', {
        email,
        deceasedGender,
        grossEstate,
        debts,
        funeralExpenses,
        netEstate,
        distribution,
      });
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setEmail('');
    } catch (e) {
      setEmailError('Failed to send email. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const btnBase = "flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 border-2";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <button onClick={handleDownload}
          className={btnBase}
          style={{ background: '#006D77', borderColor: '#006D77', color: '#C8956C' }}
          onMouseEnter={e => e.currentTarget.style.background = '#1A3A3D'}
          onMouseLeave={e => e.currentTarget.style.background = '#006D77'}>
          <Download size={15} /> Download PDF
        </button>
      </div>

      <div className="p-4 rounded-xl border" style={{ background: '#f9fafb', borderColor: '#e5e7eb' }}>
        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#1A3A3D' }}>
          Email Report
        </p>
        <div className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="flex-1 px-3 py-2.5 text-sm border rounded-lg outline-none focus:ring-2"
            style={{ borderColor: emailError ? '#dc2626' : '#d1d5db', '--tw-ring-color': '#C8956C' }}
            onKeyDown={e => e.key === 'Enter' && handleEmail()}
          />
          <button
            onClick={handleEmail}
            disabled={sending}
            className={`${btnBase} whitespace-nowrap`}
            style={{ background: sent ? '#006D77' : '#C8956C', borderColor: sent ? '#006D77' : '#C8956C', color: 'white', opacity: sending ? 0.7 : 1 }}>
            {sending ? <Loader2 size={15} className="animate-spin" /> : sent ? <CheckCircle size={15} /> : <Mail size={15} />}
            {sending ? 'Sending…' : sent ? 'Sent!' : 'Send'}
          </button>
        </div>
        {emailError && <p className="text-xs text-red-600 mt-1.5">{emailError}</p>}
        {sent && <p className="text-xs mt-1.5" style={{ color: '#006D77' }}>✓ Report sent successfully to {email || 'your email'}.</p>}
      </div>
    </div>
  );
}