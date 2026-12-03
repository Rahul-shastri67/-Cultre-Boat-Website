import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter;
export const mailConfigured = () => Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.smtp.from);

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  }
  return transporter;
}

/** Returns true only if the SMTP server accepted the message. Never throws. */
export async function sendInquiryEmail(i) {
  if (!mailConfigured()) {
    console.warn('[mail] SMTP not configured. Inquiry was NOT emailed.' + (env.isProd ? '' : ' (dev mode: see log below)'));
    if (!env.isProd) console.warn('[mail] Inquiry:', { name: i.name, email: i.email, projectType: i.projectType });
    return false;
  }
  try {
    await getTransporter().sendMail({
      from: env.smtp.from,
      to: env.contactReceiver,
      replyTo: `${i.name} <${i.email}>`,
      subject: `New inquiry: ${i.projectType} (${i.name})`,
      text: [
        `Name: ${i.name}`, `Email: ${i.email}`, `Company: ${i.company || '-'}`,
        `Project type: ${i.projectType}`, `Budget: ${i.budget || '-'}`, '', i.message,
      ].join('\n'),
    });
    return true;
  } catch (err) {
    console.error('[mail] Send failed:', err.message);
    return false;
  }
}
