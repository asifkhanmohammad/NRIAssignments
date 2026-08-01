const nodemailer = require('nodemailer');

const sendReservationEmail = async (userEmail, reservationDetails) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.mailtrap.io',
      port: process.env.EMAIL_PORT || 2525,
      auth: {
        user: process.env.EMAIL_USER || 'demo_user',
        pass: process.env.EMAIL_PASS || 'demo_pass'
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"L\'Étoile Gourmet Bistro" <reservations@gourmetbistro.com>',
      to: userEmail,
      subject: `Reservation Confirmation #${reservationDetails.reservation_id} - L'Étoile Gourmet Bistro`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto;">
          <h2 style="color: #fbbf24; text-align: center;">🍽️ L'Étoile Gourmet Bistro</h2>
          <h3 style="color: #38bdf8; text-align: center;">Reservation Confirmed!</h3>
          <p>Dear Valued Guest,</p>
          <p>Thank you for choosing L'Étoile Gourmet Bistro! Your reservation has been successfully booked. Here are your booking details:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; background-color: #1e293b; border-radius: 8px; overflow: hidden;">
            <tr style="border-bottom: 1px solid #334155;">
              <td style="padding: 12px; color: #94a3b8;">Reservation ID:</td>
              <td style="padding: 12px; font-weight: bold; color: #fbbf24;">#${reservationDetails.reservation_id}</td>
            </tr>
            <tr style="border-bottom: 1px solid #334155;">
              <td style="padding: 12px; color: #94a3b8;">Date:</td>
              <td style="padding: 12px; font-weight: bold;">${reservationDetails.reservation_date}</td>
            </tr>
            <tr style="border-bottom: 1px solid #334155;">
              <td style="padding: 12px; color: #94a3b8;">Time:</td>
              <td style="padding: 12px; font-weight: bold;">${reservationDetails.reservation_time}</td>
            </tr>
            <tr style="border-bottom: 1px solid #334155;">
              <td style="padding: 12px; color: #94a3b8;">Guests:</td>
              <td style="padding: 12px; font-weight: bold;">${reservationDetails.number_of_people} People</td>
            </tr>
            <tr>
              <td style="padding: 12px; color: #94a3b8;">Table:</td>
              <td style="padding: 12px; font-weight: bold; color: #34d399;">${reservationDetails.table_number || 'Assigned Table'}</td>
            </tr>
          </table>

          <p style="margin-top: 24px;">If you need to make modifications or cancel your reservation, please log into your account portal.</p>
          <p style="text-align: center; font-size: 12px; color: #64748b; margin-top: 32px;">L'Étoile Gourmet Bistro &bull; 742 Evergreen Terrace, NY</p>
        </div>
      `
    };

    // Attempt mail send gracefully
    const info = await transporter.sendMail(mailOptions);
    console.log('✉️ Email confirmation sent:', info.messageId);
    return true;
  } catch (err) {
    console.warn('⚠️ Email notification skipped (Mailtrap/SMTP credentials not active):', err.message);
    return false;
  }
};

module.exports = { sendReservationEmail };
