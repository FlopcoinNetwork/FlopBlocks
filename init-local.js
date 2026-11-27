const db = require('./lib/database');
db.connect(null, () => db.initialize_data_startup(() => process.exit(0)));
