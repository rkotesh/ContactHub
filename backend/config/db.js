
const mongoose = require("mongoose");
// const dns = require("dns");

// // Use public DNS servers for MongoDB SRV lookup
// dns.setServers(["8.8.8.8", "1.1.1.1"]);
const dns = require("dns");

// Apply DNS workaround only in local development
if (process.env.NODE_ENV !== "production") {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
}
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
