const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

const generateReservationReceiptPDF = async (reservation, user, resStream) => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 40, size: 'A4' });

      doc.pipe(resStream);

      // Generating QR code as data URL
      const qrData = JSON.stringify({
        reservation_id: reservation.reservation_id,
        customer: user.name,
        date: reservation.reservation_date,
        time: reservation.reservation_time,
        table: reservation.table_number || `Table #${reservation.table_id}`
      });

      const qrCodeBuffer = await QRCode.toBuffer(qrData, { width: 120, margin: 1 });

      // Header Branding
      doc.fillColor('#fbbf24').fontSize(24).text("L'Étoile Gourmet Bistro & Lounge", { align: 'center' });
      doc.fillColor('#64748b').fontSize(10).text("742 Evergreen Terrace, Downtown Food District, NY 10001", { align: 'center' });
      doc.text("Phone: +1 (555) 839-2000 | Email: reservations@gourmetbistro.com", { align: 'center' });
      doc.moveDown(1.5);

      // Title
      doc.fillColor('#0f172a').fontSize(18).text("RESERVATION RECEIPT & CONFIRMATION", { align: 'left' });
      doc.strokeColor('#cbd5e1').lineWidth(1).moveTo(40, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(1);

      // Details grid
      doc.fontSize(12).fillColor('#334155');
      doc.text(`Receipt Reference: RES-${reservation.reservation_id}-${Date.now().toString().slice(-4)}`);
      doc.text(`Booking Status: ${(reservation.status || 'CONFIRMED').toUpperCase()}`);
      doc.text(`Booking Date: ${new Date().toLocaleDateString()}`);
      doc.moveDown(1);

      // Guest Info
      doc.fillColor('#0f172a').fontSize(14).text("Customer Details", { underline: true });
      doc.fontSize(11).fillColor('#334155');
      doc.text(`Name: ${user.name || 'Valued Guest'}`);
      doc.text(`Email: ${user.email || 'N/A'}`);
      doc.text(`Phone: ${user.phone || 'N/A'}`);
      doc.moveDown(1);

      // Table & Time Info
      doc.fillColor('#0f172a').fontSize(14).text("Table & Time Allocation", { underline: true });
      doc.fontSize(11).fillColor('#334155');
      doc.text(`Reserved Date: ${reservation.reservation_date}`);
      doc.text(`Reserved Time: ${reservation.reservation_time}`);
      doc.text(`Party Size: ${reservation.number_of_people} Guests`);
      doc.text(`Assigned Table: ${reservation.table_number || 'Table #' + reservation.table_id}`);
      if (reservation.special_request) {
        doc.text(`Special Request: ${reservation.special_request}`);
      }
      doc.moveDown(1.5);

      // Embed QR code
      doc.image(qrCodeBuffer, 420, 260, { width: 110 });
      doc.fontSize(8).fillColor('#64748b').text("Scan QR Code at Host Station", 410, 375, { align: 'center' });

      // Terms & Footer
      doc.moveDown(3);
      doc.strokeColor('#e2e8f0').lineWidth(0.5).moveTo(40, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(1);
      doc.fontSize(9).fillColor('#94a3b8').text("Terms: Please arrive 10 minutes prior to your reserved time. Tables are held for up to 15 minutes past reservation time. Thank you for dining with us!", { align: 'center' });

      doc.end();
      resolve(true);
    } catch (error) {
      console.error('PDF Receipt Generation Error:', error);
      reject(error);
    }
  });
};

module.exports = { generateReservationReceiptPDF };
