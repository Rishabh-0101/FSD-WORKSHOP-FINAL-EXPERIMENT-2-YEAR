const { MongoClient } = require('mongodb');
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const db = client.db('studentDB');
    const exists = await db.listCollections({ name: 'students' }).hasNext();
    if (!exists) await db.createCollection('students');
    console.log('Database: studentDB');
    console.log('Collections:', (await db.listCollections().toArray()).map((c) => c.name));
  } finally {
    await client.close();
  }
}
main().catch((e) => { console.error('MongoDB error:', e.message); process.exitCode = 1; });
