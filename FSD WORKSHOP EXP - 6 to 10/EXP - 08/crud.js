const { MongoClient } = require('mongodb');
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');
    await students.deleteMany({}); // har run par fresh data

    await students.insertMany([
      { name: 'Aman', age: 19, course: 'CSE' },
      { name: 'Priya', age: 21, course: 'IT' },
      { name: 'Rahul', age: 22, course: 'ECE' },
      { name: 'Sneha', age: 20, course: 'CSE' },
      { name: 'Vikas', age: 23, course: 'ME' },
    ]);
    console.log('5 students inserted');
    console.table(await students.find({ age: { $gt: 20 } }, { projection: { _id: 0 } }).toArray());

    await students.updateOne({ name: 'Aman' }, { $set: { age: 21 } });
    console.log('Updated:', await students.findOne({ name: 'Aman' }));

    const del = await students.deleteOne({ name: 'Vikas' });
    console.log('Deleted count:', del.deletedCount);
    console.table(await students.find({}, { projection: { _id: 0 } }).toArray());
  } finally {
    await client.close();
  }
}
main().catch((e) => { console.error('MongoDB error:', e.message); process.exitCode = 1; });
