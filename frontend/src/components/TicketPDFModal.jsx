import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import { X, Download, Printer, Film, Calendar, Clock, MapPin, Ticket, ShieldCheck } from 'lucide-react';

export default function TicketPDFModal({ booking, onClose }) {
  const ticketRef = useRef(null);

  if (!booking) return null;

  const seatsList = booking.seats
    ? booking.seats.map(s => s.SeatNumber || s).join(', ')
    : 'Selected Seats';

  const downloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    doc.setFillColor(11, 15, 25);
    doc.rect(0, 0, 210, 297, 'F');

    // Header Title
    doc.setTextColor(229, 9, 20);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('CINEPASS - E-TICKET', 20, 25);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Booking Reference ID: #${booking.BookingID || '1001'}`, 20, 32);
    doc.text(`Transaction ID: ${booking.TransactionID || 'TXN_SANDBOX'}`, 20, 38);

    // Divider Line
    doc.setDrawColor(229, 9, 20);
    doc.setLineWidth(0.8);
    doc.line(20, 44, 190, 44);

    // Movie Box
    doc.setFillColor(19, 27, 46);
    doc.roundedRect(20, 50, 170, 75, 4, 4, 'F');

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(booking.MovieTitle || 'Movie Title', 30, 65);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text(`Theatre: ${booking.TheatreName || 'Cinema Screen'}`, 30, 75);
    doc.text(`City: ${booking.CityName || 'New York'}`, 30, 82);
    doc.text(`Screen: ${booking.ScreenName || 'IMAX Screen 1'}`, 30, 89);
    doc.text(`Show Date & Time: ${booking.ShowDate || ''} | ${booking.StartTime || ''}`, 30, 96);
    
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(245, 158, 11);
    doc.text(`Seats Allocated: ${seatsList}`, 30, 106);
    doc.text(`Total Amount Paid: $${booking.TotalAmount}`, 30, 114);

    // Verification Note
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    doc.text('Please scan this E-Ticket QR code at the cinema entry gate.', 20, 138);

    doc.save(`CinePass_Ticket_#${booking.BookingID}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl glass-card rounded-3xl border border-gray-700/80 shadow-2xl p-6 md:p-8 space-y-6">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-gray-800/80 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Action Bar */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div className="flex items-center space-x-2 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">Confirmed Ticket</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={downloadPDF}
              className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center space-x-1.5 transition-all shadow-md shadow-red-600/30"
            >
              <Download className="w-4 h-4" />
              <span>PDF Download</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold flex items-center space-x-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Printable Ticket Container */}
        <div ref={ticketRef} className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 space-y-5 text-gray-200">
          
          {/* Ticket Header */}
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div className="flex items-center space-x-2">
              <Film className="w-5 h-5 text-red-600" />
              <span className="font-extrabold text-white tracking-wider">CINEPASS ENTRY TICKET</span>
            </div>
            <span className="text-xs text-gray-400 font-mono">#{booking.BookingID}</span>
          </div>

          {/* Ticket Body Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            
            {/* Left Movie Info */}
            <div className="sm:col-span-2 space-y-2">
              <h2 className="text-xl font-black text-white">{booking.MovieTitle}</h2>

              <div className="space-y-1 text-xs text-gray-300">
                <p className="flex items-center font-medium">
                  <MapPin className="w-3.5 h-3.5 mr-1.5 text-red-500 flex-shrink-0" />
                  <span>{booking.TheatreName} ({booking.CityName})</span>
                </p>
                <p className="flex items-center">
                  <Ticket className="w-3.5 h-3.5 mr-1.5 text-amber-500 flex-shrink-0" />
                  <span>Screen: {booking.ScreenName}</span>
                </p>
                <p className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-blue-400 flex-shrink-0" />
                  <span>{booking.ShowDate}</span>
                </p>
                <p className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-purple-400 flex-shrink-0" />
                  <span>Showtime: {booking.StartTime}</span>
                </p>
              </div>

              <div className="pt-2">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">Allocated Seats</p>
                <p className="text-lg font-black text-amber-400">{seatsList}</p>
              </div>
            </div>

            {/* Right QR Code Scanner */}
            <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl shadow-inner">
              <QRCodeSVG
                value={`CINEPASS-TICKET-${booking.BookingID}-${booking.TransactionID || 'SANDBOX'}`}
                size={110}
                level="H"
              />
              <span className="text-[9px] font-mono text-gray-700 font-bold mt-1">SCAN AT GATE</span>
            </div>

          </div>

          {/* Ticket Footer */}
          <div className="border-t border-dashed border-gray-800 pt-3 flex items-center justify-between text-xs text-gray-400">
            <div>
              <span className="text-[10px] text-gray-500 block">TRANSACTION ID</span>
              <span className="font-mono text-gray-300">{booking.TransactionID || 'TXN_SANDBOX'}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-500 block">TOTAL PAID</span>
              <span className="font-black text-white text-sm">${booking.TotalAmount}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
