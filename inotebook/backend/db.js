const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/inotebook?readPreference=primary&appname=MongoDB%directConnection=true&ssl=false'; // Adjust DB name as needed

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectToMongo;
