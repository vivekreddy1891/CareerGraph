const { driver } = require("../src/config/database");

async function expandGraph() {
    const session = driver.session();

    try {
        console.log("🔗 Expanding CareerGraph...");

        // --------------------------------------------------
        // Java → Backend / Software Development
        // --------------------------------------------------

        await session.run(`
            MATCH (java:Skill {name: "Java"})
            MATCH (backend:Technology {name: "Spring Ecosystem"})
            MERGE (java)-[:LEADS_TO]->(backend)
        `);

        // --------------------------------------------------
        // SQL → Backend / Data
        // --------------------------------------------------

        await session.run(`
            MATCH (sql:Skill {name: "SQL"})
            MATCH (backend:Job {title: "Backend Developer"})
            MERGE (backend)-[:REQUIRES]->(sql)
        `);

        // --------------------------------------------------
        // Data Structures → Software Developer
        // --------------------------------------------------

        await session.run(`
            MATCH (dsa:Skill {name: "Data Structures"})
            MATCH (job:Job {title: "Software Developer"})
            MERGE (job)-[:REQUIRES]->(dsa)
        `);

        // --------------------------------------------------
        // Git → Software Developer
        // --------------------------------------------------

        await session.run(`
            MATCH (git:Skill {name: "Git"})
            MATCH (job:Job {title: "Software Developer"})
            MERGE (job)-[:REQUIRES]->(git)
        `);

        // --------------------------------------------------
        // Java → Java Developer
        // --------------------------------------------------

        await session.run(`
            MATCH (java:Skill {name: "Java"})
            MATCH (javaTech:Technology {name: "Java Development"})
            MATCH (job:Job {title: "Java Developer"})

            MERGE (java)-[:LEADS_TO]->(javaTech)
            MERGE (javaTech)-[:REQUIRED_FOR]->(job)
            MERGE (job)-[:REQUIRES]->(java)
        `);

        // --------------------------------------------------
        // Java → Backend Developer
        // --------------------------------------------------

        await session.run(`
            MATCH (java:Skill {name: "Java"})
            MATCH (backend:Job {title: "Backend Developer"})

            MERGE (backend)-[:REQUIRES]->(java)
        `);

        // --------------------------------------------------
        // Backend Developer → More Companies
        // --------------------------------------------------

        await session.run(`
            MATCH (job:Job {title: "Backend Developer"})
            MATCH (amazon:Company {name: "Amazon"})
            MATCH (microsoft:Company {name: "Microsoft"})

            MERGE (job)-[:OFFERED_BY]->(amazon)
            MERGE (job)-[:OFFERED_BY]->(microsoft)
        `);

        console.log("✅ Graph relationships expanded successfully!");

    } catch (error) {
        console.error("❌ Failed to expand graph:");
        console.error(error);

    } finally {
        await session.close();
        await driver.close();
    }
}

expandGraph();