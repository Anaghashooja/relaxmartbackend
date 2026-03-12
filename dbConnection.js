const mongoose = require('mongoose');
const dbURI = "mongodb://127.0.0.1:27017/relaxmart_db"; 

mongoose.connect(dbURI)
    .then(() => console.log("MongoDB connected for Relax Mart"))
    .catch(err => console.log("Direct connection error: ", err));

const connectDB = async () => {
    try {
        await mongoose.connect(dbURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully via async function');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

module.exports = connectDB;