const { driver } = require("../src/config/database");

async function completeGraph() {
    const session = driver.session();

    try {
        console.log("🔧 Completing CareerGraph...");

        await session.run(`
            MATCH (job:Job {title: "Data Scientist"})
            MATCH (python:Skill {name: "Python"})
            MATCH (ml:Skill {name: "Machine Learning"})
            MATCH (sql:Skill {name: "SQL"})

            MERGE (job)-[:REQUIRES]->(python)
            MERGE (job)-[:REQUIRES]->(ml)
            MERGE (job)-[:REQUIRES]->(sql)
        `);

        await session.run(`
            MATCH (job:Job {title: "ML Engineer"})
            MATCH (python:Skill {name: "Python"})
            MATCH (ml:Skill {name: "Machine Learning"})

            MERGE (job)-[:REQUIRES]->(python)
            MERGE (job)-[:REQUIRES]->(ml)
        `);

        await session.run(`
            MATCH (job:Job {title: "DevOps Engineer"})
            MATCH (docker:Skill {name: "Docker"})
            MATCH (linux:Skill {name: "Linux"})
            MATCH (git:Skill {name: "Git"})

            MERGE (job)-[:REQUIRES]->(docker)
            MERGE (job)-[:REQUIRES]->(linux)
            MERGE (job)-[:REQUIRES]->(git)
        `);

        await session.run(`
            MATCH (job:Job {title: "Cloud Engineer"})
            MATCH (aws:Skill {name: "AWS"})
            MATCH (docker:Skill {name: "Docker"})
            MATCH (linux:Skill {name: "Linux"})

            MERGE (job)-[:REQUIRES]->(aws)
            MERGE (job)-[:REQUIRES]->(docker)
            MERGE (job)-[:REQUIRES]->(linux)
        `);

        await session.run(`
            MATCH (job:Job {title: "Frontend Developer"})
            MATCH (html:Skill {name: "HTML"})
            MATCH (css:Skill {name: "CSS"})
            MATCH (js:Skill {name: "JavaScript"})
            MATCH (react:Skill {name: "React"})

            MERGE (job)-[:REQUIRES]->(html)
            MERGE (job)-[:REQUIRES]->(css)
            MERGE (job)-[:REQUIRES]->(js)
            MERGE (job)-[:REQUIRES]->(react)
        `);

        await session.run(`
            MATCH (job:Job {title: "Full Stack Developer"})
            MATCH (html:Skill {name: "HTML"})
            MATCH (css:Skill {name: "CSS"})
            MATCH (js:Skill {name: "JavaScript"})
            MATCH (react:Skill {name: "React"})
            MATCH (node:Skill {name: "Node.js"})
            MATCH (sql:Skill {name: "SQL"})

            MERGE (job)-[:REQUIRES]->(html)
            MERGE (job)-[:REQUIRES]->(css)
            MERGE (job)-[:REQUIRES]->(js)
            MERGE (job)-[:REQUIRES]->(react)
            MERGE (job)-[:REQUIRES]->(node)
            MERGE (job)-[:REQUIRES]->(sql)
        `);

        console.log("✅ Career requirements completed!");

    } catch (error) {
        console.error("❌ Failed to complete graph:");
        console.error(error);

    } finally {
        await session.close();
        await driver.close();
    }
}

completeGraph();