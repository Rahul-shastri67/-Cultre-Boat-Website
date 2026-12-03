import validator from 'validator';
import { contactOptions } from '../seed/data.js';

const clean = (v, max) => validator.stripLow(String(v ?? '').trim(), true).slice(0, max);

export function validateContact(req, res, next) {
  const b = req.body || {};

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots learn nothing.
  if (b.website) return res.status(201).json({ ok: true, message: 'Thank you. Your message has been received.' });

  const data = {
    name: clean(b.name, 120),
    email: clean(b.email, 200).toLowerCase(),
    company: clean(b.company, 160),
    projectType: clean(b.projectType, 80),
    budget: clean(b.budget, 80),
    message: clean(b.message, 4000),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your name.';
  if (!validator.isEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (!contactOptions.projectTypes.includes(data.projectType)) errors.projectType = 'Please choose a project type.';
  if (data.budget && !contactOptions.budgets.includes(data.budget)) errors.budget = 'Please choose a budget from the list.';
  if (data.message.length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';

  if (Object.keys(errors).length) return res.status(400).json({ ok: false, message: 'Please fix the highlighted fields.', errors });

  req.contact = data;
  next();
}
