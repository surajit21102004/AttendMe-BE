const express = require('express');
const dotenv = require('dotenv');
const app = express();

dotenv.config();

app.use(express.json());

const indexRoutes = require('./src/routes/indexRoutes');
const dbRoutes = require('./src/routes/dbRoutes');
const debugRoutes = require('./src/routes/debugRoutes');

app.use('/', indexRoutes);
app.use('/db', dbRoutes);
app.use('/debug', debugRoutes);

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
