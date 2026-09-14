import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Button from '../ui/Button';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { IoDownloadOutline, IoCalendarOutline, IoLocationOutline, IoTicketOutline, IoPrintOutline } from 'react-icons/io5';

const QRTicket = ({ booking }) => {
  const { event, tickets, id, qrCode, totalPrice, paymentMethod } = booking;
  const ticketCount = tickets?.reduce((acc, t) => acc + t.quantity, 0) || 0;
  const ticketRef = useRef(null);

  const handleDownload = () => {
    const ticketEl = ticketRef.current;
    if (!ticketEl) return;

    // Use html2canvas-like approach: clone, serialize, download
    import('html2canvas').then(({ default: html2canvas }) => {
      html2canvas(ticketEl, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        logging: false,
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = `myticket-${id.split('-')[0].toUpperCase()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }).catch(() => {
      // Fallback: QR-only download
      const svg = document.getElementById('qr-code-svg');
      if (!svg) return;
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width + 40;
        canvas.height = img.height + 40;
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const link = document.createElement('a');
        link.download = `ticket-${id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    });
  };

  const handlePrint = () => window.print();

  return (
    <div className="space-y-4">
      {/* The ticket card (used for screenshot download) */}
      <div
        ref={ticketRef}
        id="printable-ticket"
        className="bg-white rounded-3xl overflow-hidden border-2 border-ink/10 shadow-premium max-w-sm mx-auto print:shadow-none print:border-ink/30"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-coral-500 to-coral-600 p-6 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute -left-4 bottom-0 w-20 h-20 bg-white/5 rounded-full" />
          <div className="relative">
            <p className="text-[10px] font-bold uppercase tracking-widest text-coral-200 mb-1">MyTicket</p>
            <h3 className="font-bold text-xl leading-tight mb-1">{event?.title}</h3>
            <p className="text-coral-100 text-xs">{event?.city}</p>
          </div>
        </div>

        {/* Perforation line */}
        <div className="relative flex items-center">
          <div className="absolute -left-3 w-6 h-6 bg-cream rounded-full border-r border-ink/10" />
          <div className="flex-1 border-t-2 border-dashed border-ink/15 mx-3" />
          <div className="absolute -right-3 w-6 h-6 bg-cream rounded-full border-l border-ink/10" />
        </div>

        {/* QR + details */}
        <div className="p-6">
          {/* Event info */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-sm">
              <div className="h-7 w-7 rounded-lg bg-coral-50 flex items-center justify-center flex-shrink-0">
                <IoCalendarOutline className="w-4 h-4 text-coral-500" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Date</p>
                <p className="font-semibold text-ink text-xs">{formatDate(event?.startDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-7 w-7 rounded-lg bg-mint-50 flex items-center justify-center flex-shrink-0">
                <IoLocationOutline className="w-4 h-4 text-mint-700" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Venue</p>
                <p className="font-semibold text-ink text-xs">{event?.venue}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-7 w-7 rounded-lg bg-[#e4e8f8] flex items-center justify-center flex-shrink-0">
                <IoTicketOutline className="w-4 h-4 text-[#48558d]" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tickets</p>
                <p className="font-semibold text-ink text-xs">{ticketCount} × Admission</p>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center bg-white border-2 border-ink/8 rounded-2xl p-5 mb-4">
            <QRCodeSVG
              id="qr-code-svg"
              value={`${window.location.origin}/verify/${id}`}
              size={160}
              level="H"
              includeMargin={false}
            />
            <p className="text-[10px] text-slate-400 mt-3 uppercase tracking-wider font-bold">Scan at entry</p>
          </div>

          {/* Booking reference */}
          <div className="bg-cream rounded-xl p-3 flex justify-between items-center">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Reference</p>
              <p className="font-mono font-bold text-ink text-sm">{id.split('-')[0].toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Paid via</p>
              <p className="font-semibold text-ink text-xs">{paymentMethod === 'FREE' ? 'Free' : paymentMethod}</p>
            </div>
          </div>

          {/* Total */}
          {totalPrice > 0 && (
            <div className="mt-3 pt-3 border-t border-ink/8 flex justify-between items-center">
              <p className="text-xs text-slate-400 font-medium">Total paid</p>
              <p className="font-bold text-ink">{formatCurrency(totalPrice)}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-ink px-6 py-3 flex items-center justify-between">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">MyTicket.ke</p>
          <p className="text-[10px] text-slate-500">Valid for 1 event</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 max-w-sm mx-auto">
        <Button onClick={handleDownload} variant="primary" className="flex-1 gap-2">
          <IoDownloadOutline className="w-4 h-4" />
          Download
        </Button>
        <Button onClick={handlePrint} variant="outline" className="gap-2">
          <IoPrintOutline className="w-4 h-4" />
          Print
        </Button>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body > *:not(#root) { display: none; }
          #printable-ticket { box-shadow: none !important; }
        }
      `}</style>
    </div>
  );
};

export default QRTicket;
