const dotenv = require("dotenv");
dotenv.config();

module.exports = {
    apiBaseUrl: process.env.API_URL || "http://localhost:9091",
    timeout: parseInt(process.env.TIMEOUT || "10000"),
};
