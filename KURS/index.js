const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/meningBazam')
  .then(() => console.log('MongoDB ga muvaffaqiyatli ulandik!'))
  .catch(err => console.error('Ulanishda xato:', err));