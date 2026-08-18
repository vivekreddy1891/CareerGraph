const neo4j = require("neo4j-driver");
require("dotenv").config();

const driver = neo4j.driver(
    process.env.COGNODB_URI,
    neo4j.auth.basic(
        process.env.COGNODB_USERNAME,
        process.env.COGNODB_PASSWORD
    )
);

async function verifyConnection() {
    try {
        console.log("Connecting to CognoDB...");

        await driver.verifyConnectivity();

        console.log("✅ Connected to CognoDB successfully");
    } catch (error) {
        console.error("❌ CognoDB connection failed:");
        console.error(error);
    }
}

module.exports = {
    driver,
    verifyConnection
};