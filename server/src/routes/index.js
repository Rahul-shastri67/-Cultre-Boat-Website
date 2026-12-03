import { Router } from 'express';
import { listProjects, getProject } from '../controllers/projectController.js';
import { listServices } from '../controllers/serviceController.js';
import { getOptions, submitContact } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validateContact.js';
import { contactLimiter } from '../middleware/rateLimit.js';
import { dbReady } from '../config/db.js';
import { mailConfigured } from '../services/mail.js';

const router = Router();

router.get('/health', (req, res) => res.json({ ok: true, uptime: process.uptime(), database: dbReady() ? 'connected' : 'unavailable (serving seed data)', email: mailConfigured() ? 'configured' : 'not configured' }));
router.get('/projects', listProjects);
router.get('/projects/:slug', getProject);
router.get('/services', listServices);
router.get('/contact/options', getOptions);
router.post('/contact', contactLimiter, validateContact, submitContact);

export default router;
