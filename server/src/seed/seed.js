import mongoose from 'mongoose';
import { connectDb, dbReady } from '../config/db.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import { projects, services } from './data.js';

/** Idempotent: upserts by slug / key, so it can be run any number of times. */
export async function seed() {
  await Project.bulkWrite(projects.map((p) => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } })));
  await Service.bulkWrite(services.map((s) => ({ updateOne: { filter: { key: s.key }, update: { $set: s }, upsert: true } })));
  await Project.syncIndexes();
  await Service.syncIndexes();
  console.log(`[seed] ${projects.length} projects and ${services.length} services upserted`);
}

// Run directly: `npm run seed`
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  (async () => {
    await connectDb();
    if (!dbReady()) { console.error('[seed] No database connection. Set MONGODB_URI in server/.env'); process.exit(1); }
    await seed();
    await mongoose.disconnect();
  })();
}
