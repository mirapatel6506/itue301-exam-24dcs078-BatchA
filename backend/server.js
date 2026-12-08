require('dotenv').config({ path: require('path').join(__dirname, '.env') });
console.log('Mongo URI loaded:', !!process.env.MONGO_URI);
const express = require('express'), cors = require('cors'), mongoose = require('mongoose');
const requestLogger = require('./middleware/requestLogger');
const { notFound, errorHandler } = require('./middleware/errors');
require('./listeners/notificationListener'); // register once

const app = express();
app.use(requestLogger);
app.use(cors());
app.use(express.json());
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/hubs', require('./routes/hubs'));
app.use('/api/v1/parcels', require('./routes/parcels'));
app.use(notFound);
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT, () => console.log('API on port', process.env.PORT)))
  .catch(e => { console.error(e.message); process.exit(1); });
