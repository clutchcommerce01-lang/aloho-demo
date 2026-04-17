import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import products from '../products.json';

const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function cuid() {
  const ts  = Date.now().toString(36);
  const rnd = Math.random().toString(36).slice(2, 10);
  return `c${ts}${rnd}`;
}

async function main() {
  console.log('🌱 Seeding database...');

  // Admin user
  const adminPass = await bcrypt.hash('Aloho2024!', 12);
  const now = new Date().toISOString();

  const existingAdmin = db.prepare('SELECT id FROM User WHERE email = ?').get('alohovisionyaudio@gmail.com') as { id: string } | undefined;
  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO User (id, email, name, password, role, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(cuid(), 'alohovisionyaudio@gmail.com', 'Almudena Guillén', adminPass, 'ADMIN', now, now);
    console.log('✅ Admin user created: alohovisionyaudio@gmail.com / Aloho2024!');
  } else {
    console.log('ℹ️  Admin user already exists');
  }

  // Products
  const premiumBrands = new Set(['TOM FORD', 'VICTORIA BECKHAM', 'KARL LAGERFELD', 'LACOSTE', 'DKNY', 'GUESS', 'SWAROVSKI', 'NEW BALANCE', 'TIMBERLAND']);

  const insert = db.prepare(`
    INSERT OR IGNORE INTO Product (id, sku, name, description, price, stock, inStock, category, material, gender, brand, images, slug, featured, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((items: typeof products) => {
    let count = 0;
    for (const p of items as {
      sku: string; name: string; price: number; category: string;
      brand: string; material: string; gender: string; slug: string;
      stock: number; inStock: boolean;
    }[]) {
      const featured = premiumBrands.has((p.brand ?? '').toUpperCase()) ? 1 : 0;
      const result = insert.run(
        cuid(), p.sku, p.name, null, p.price, p.stock || 1, p.inStock ? 1 : 0,
        p.category, p.material || null, p.gender || null, p.brand || null,
        '[]', p.slug, featured, now, now,
      );
      if (result.changes > 0) count++;
    }
    return count;
  });

  const created = insertMany(products);
  const total   = (db.prepare('SELECT COUNT(*) as n FROM Product').get() as { n: number }).n;
  console.log(`✅ ${created} new products inserted (${total} total in DB)`);
  console.log('🎉 Seed complete!');
}

main().catch(e => { console.error(e); process.exit(1); });
