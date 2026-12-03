import ContactInquiry from '../models/ContactInquiry.js';
import { dbReady } from '../config/db.js';
import { sendInquiryEmail } from '../services/mail.js';
import { contactOptions } from '../seed/data.js';
import { env } from '../config/env.js';

export const getOptions = (req, res) => res.json({ ok: true, ...contactOptions });

export async function submitContact(req, res, next) {
  try {
    const data = req.contact;
    let saved = false;
    if (dbReady()) {
      try { await ContactInquiry.create({ ...data, ip: req.ip }); saved = true; }
      catch (err) { console.error('[contact] DB save failed:', err.message); }
    }
    const emailed = await sendInquiryEmail(data);

    // Only claim success if the message actually reached somewhere.
    if (!saved && !emailed) {
      return res.status(503).json({
        ok: false,
        message: `We could not record your message right now. Please email us directly at ${env.contactReceiver}.`,
      });
    }
    if (saved && !emailed) {
      // Stored in the database; email notification unavailable. Not claiming an email was sent.
      return res.status(201).json({ ok: true, saved, emailed, message: 'Thank you. Your message has been received and saved. We will get back to you soon.' });
    }
    res.status(201).json({ ok: true, saved, emailed, message: 'Thank you. Your message has been sent. We will get back to you soon.' });
  } catch (e) { next(e); }
}
