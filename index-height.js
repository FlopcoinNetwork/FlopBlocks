const db=require('./lib/database');
const settings=require('./lib/settings');
const mongoose=require('mongoose');
db.connect(null, async () => {
  try {
    const s=await require('./models/stats').findOne({coin:settings.coin.name}).lean();
    if(!s || !Number.isInteger(s.last)) throw Error('No saved index height');
    console.log(s.last);
    await mongoose.disconnect();
  } catch(e) { console.error('Failed to read saved index height'); process.exit(1); }
});
