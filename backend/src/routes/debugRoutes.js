const express = require("express");
const router = express.Router();

const { driver } = require("../config/database");


// --------------------------------------------------
// GRAPH SUMMARY
// --------------------------------------------------

router.get("/graph-summary", async (req, res) => {
    const session = driver.session();

    try {
        // Get node counts
        const nodeResult = await session.run(`
            MATCH (n)
            UNWIND labels(n) AS label
            RETURN label, COUNT(*) AS count
            ORDER BY label
        `);

        // Get relationship counts
        const relationshipResult = await session.run(`
            MATCH ()-[r]->()
            RETURN type(r) AS relationship, COUNT(*) AS count
            ORDER BY relationship
        `);

        const nodes = nodeResult.records.map(record => ({
            labels: [record.get("label")],
            count: Number(record.get("count"))
        }));

        const relationships = relationshipResult.records.map(record => ({
            relationship: record.get("relationship"),
            count: Number(record.get("count"))
        }));

        res.json({
            nodes,
            relationships
        });

    } catch (error) {
        console.error("Graph summary failed:", error);

        res.status(500).json({
            error: "Failed to fetch graph summary",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


// --------------------------------------------------
// FULL GRAPH
// Student → Skill → Technology → Job → Company
// --------------------------------------------------

router.get("/graph", async (req, res) => {
    const session = driver.session();

    try {
        const result = await session.run(`
            MATCH (a)-[r]->(b)

            RETURN
                elementId(a) AS sourceId,
                elementId(b) AS targetId,

                labels(a)[0] AS sourceType,
                labels(b)[0] AS targetType,

                COALESCE(a.name, a.title) AS source,
                COALESCE(b.name, b.title) AS target,

                type(r) AS relationship

            LIMIT 100
        `);

        const graph = result.records.map(record => ({
            sourceId: record.get("sourceId"),
            targetId: record.get("targetId"),

            sourceType: record.get("sourceType"),
            targetType: record.get("targetType"),

            source: record.get("source"),
            target: record.get("target"),

            relationship: record.get("relationship")
        }));

        res.json(graph);

    } catch (error) {
        console.error("Graph fetch failed:", error);

        res.status(500).json({
            error: "Failed to fetch graph",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


// --------------------------------------------------
// TEST DATABASE CONNECTION
// --------------------------------------------------

router.get("/db-test", async (req, res) => {
    const session = driver.session();

    try {
        const result = await session.run(`
            RETURN 1 AS result
        `);

        res.json({
            connected: true,
            result: Number(result.records[0].get("result"))
        });

    } catch (error) {
        console.error("Database test failed:", error);

        res.status(500).json({
            connected: false,
            error: error.message
        });

    } finally {
        await session.close();
    }
});


module.exports = router;