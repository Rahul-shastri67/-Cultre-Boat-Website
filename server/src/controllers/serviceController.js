import Service from '../models/Service.js';
import { dbReady } from '../config/db.js';
import { services as seedServices } from '../seed/data.js';

export async function listServices(req, res, next) {
  try {
    let items = [];
    if (dbReady()) items = (await Service.find().sort({ order: 1 }).select('-_id -__v -createdAt -updatedAt').lean());
    if (!items.length) items = [...seedServices].sort((a, b) => a.order - b.order);
    res.json({ ok: true, count: items.length, items });
  } catch (e) { next(e); }
}
