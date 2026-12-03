import Project from '../models/Project.js';
import { dbReady } from '../config/db.js';
import { projects as seedProjects } from '../seed/data.js';

const CATS = ['Social', 'Branding', 'Design', 'Photography', 'PR', 'Collaborations'];
const strip = (p) => { const o = p.toObject ? p.toObject() : { ...p }; delete o._id; delete o.__v; delete o.createdAt; delete o.updatedAt; return o; };

async function allProjects() {
  if (dbReady()) {
    const rows = await Project.find().sort({ order: 1 }).lean();
    if (rows.length) return rows.map(strip);
  }
  return [...seedProjects].sort((a, b) => a.order - b.order);
}

export async function listProjects(req, res, next) {
  try {
    let items = await allProjects();
    const { category, featured } = req.query;
    if (featured === 'true') items = items.filter((p) => p.featured);
    if (category && category !== 'All') {
      const wanted = CATS.find((c) => c.toLowerCase() === String(category).toLowerCase());
      if (!wanted) return res.status(400).json({ ok: false, message: `Unknown category. Use one of: ${CATS.join(', ')}` });
      items = items.filter((p) => p.categories.includes(wanted));
    }
    res.json({ ok: true, count: items.length, items });
  } catch (e) { next(e); }
}

export async function getProject(req, res, next) {
  try {
    const items = await allProjects();
    const idx = items.findIndex((p) => p.slug === req.params.slug);
    if (idx === -1) return res.status(404).json({ ok: false, message: 'Project not found' });
    const project = items[idx];
    const related = items
      .filter((p) => p.slug !== project.slug && p.categories.some((c) => project.categories.includes(c)))
      .slice(0, 3);
    const next_ = items[(idx + 1) % items.length];
    const prev = items[(idx - 1 + items.length) % items.length];
    res.json({
      ok: true, project, related,
      next: next_.slug !== project.slug ? { slug: next_.slug, title: next_.title } : null,
      prev: prev.slug !== project.slug ? { slug: prev.slug, title: prev.title } : null,
    });
  } catch (e) { next(e); }
}
