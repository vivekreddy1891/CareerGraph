const { driver } = require("../src/config/database");

const {
    skills,
    technologies,
    jobs,
    companies,
    industries,
    courses
} = require("./data");

async function seedDatabase() {
    const session = driver.session();

    try {
        console.log("🌱 Starting database seed...");

        // Clear existing database
        await session.run(`
            MATCH (n)
            DETACH DELETE n
        `);

        console.log("🧹 Existing data cleared");

        // Skills
        for (const skill of skills) {
            await session.run(
                `
                CREATE (:Skill {
                    name: $name,
                    category: $category
                })
                `,
                skill
            );
        }

        console.log(`✅ ${skills.length} skills created`);

        // Technologies
        for (const technology of technologies) {
            await session.run(
                `
                CREATE (:Technology {
                    name: $name,
                    category: $category
                })
                `,
                technology
            );
        }

        console.log(`✅ ${technologies.length} technologies created`);

        // Jobs
        for (const job of jobs) {
            await session.run(
                `
                CREATE (:Job {
                    title: $title,
                    salary: $salary,
                    experienceLevel: $experienceLevel
                })
                `,
                {
                    title: job.title,
                    salary: job.salary,
                    experienceLevel: job.experienceLevel
                }
            );
        }

        console.log(`✅ ${jobs.length} jobs created`);

        // Companies
        for (const company of companies) {
            await session.run(
                `
                CREATE (:Company {
                    name: $name,
                    location: $location,
                    size: $size
                })
                `,
                company
            );
        }

        console.log(`✅ ${companies.length} companies created`);

        // Industries
        for (const name of industries) {
            await session.run(
                `
                CREATE (:Industry {
                    name: $name
                })
                `,
                { name }
            );
        }

        console.log(`✅ ${industries.length} industries created`);

        // Courses
        for (const course of courses) {
            await session.run(
                `
                CREATE (:Course {
                    name: $name,
                    platform: $platform
                })
                `,
                course
            );
        }

        console.log(`✅ ${courses.length} courses created`);

        console.log("🔗 Creating relationships...");

        // Skill → Technology
        await session.run(`
            MATCH (java:Skill {name: "Java"})
            MATCH (javaTech:Technology {name: "Java Development"})
            CREATE (java)-[:LEADS_TO]->(javaTech)

            WITH javaTech
            MATCH (spring:Skill {name: "Spring Boot"})
            MATCH (springTech:Technology {name: "Spring Ecosystem"})
            CREATE (spring)-[:LEADS_TO]->(springTech)
        `);

        // More Skill → Technology relationships
        await session.run(`
            MATCH (python:Skill {name: "Python"})
            MATCH (pythonTech:Technology {name: "Python Development"})
            CREATE (python)-[:LEADS_TO]->(pythonTech)

            MATCH (react:Skill {name: "React"})
            MATCH (reactTech:Technology {name: "React Development"})
            CREATE (react)-[:LEADS_TO]->(reactTech)

            MATCH (node:Skill {name: "Node.js"})
            MATCH (nodeTech:Technology {name: "Node.js Development"})
            CREATE (node)-[:LEADS_TO]->(nodeTech)

            MATCH (aws:Skill {name: "AWS"})
            MATCH (cloudTech:Technology {name: "Cloud Computing"})
            CREATE (aws)-[:LEADS_TO]->(cloudTech)

            MATCH (docker:Skill {name: "Docker"})
            MATCH (devopsTech:Technology {name: "DevOps"})
            CREATE (docker)-[:LEADS_TO]->(devopsTech)

            MATCH (ml:Skill {name: "Machine Learning"})
            MATCH (mlTech:Technology {name: "Machine Learning"})
            CREATE (ml)-[:LEADS_TO]->(mlTech)
        `);

        // Technology → Job
        await session.run(`
            MATCH (tech:Technology {name: "Java Development"})
            MATCH (job:Job {title: "Java Developer"})
            CREATE (tech)-[:REQUIRED_FOR]->(job)

            MATCH (job2:Job {title: "Software Developer"})
            CREATE (tech)-[:REQUIRED_FOR]->(job2)

            MATCH (springTech:Technology {name: "Spring Ecosystem"})
            MATCH (backend:Job {title: "Backend Developer"})
            CREATE (springTech)-[:REQUIRED_FOR]->(backend)

            MATCH (reactTech:Technology {name: "React Development"})
            MATCH (frontend:Job {title: "Frontend Developer"})
            CREATE (reactTech)-[:REQUIRED_FOR]->(frontend)

            MATCH (nodeTech:Technology {name: "Node.js Development"})
            MATCH (fullstack:Job {title: "Full Stack Developer"})
            CREATE (nodeTech)-[:REQUIRED_FOR]->(fullstack)

            MATCH (cloudTech:Technology {name: "Cloud Computing"})
            MATCH (cloudJob:Job {title: "Cloud Engineer"})
            CREATE (cloudTech)-[:REQUIRED_FOR]->(cloudJob)

            MATCH (devopsTech:Technology {name: "DevOps"})
            MATCH (devops:Job {title: "DevOps Engineer"})
            CREATE (devopsTech)-[:REQUIRED_FOR]->(devops)

            MATCH (mlTech:Technology {name: "Machine Learning"})
            MATCH (mlJob:Job {title: "ML Engineer"})
            CREATE (mlTech)-[:REQUIRED_FOR]->(mlJob)
        `);

        // Job → Company
        await session.run(`
            MATCH (job:Job {title: "Software Developer"})
            MATCH (microsoft:Company {name: "Microsoft"})
            CREATE (job)-[:OFFERED_BY]->(microsoft)

            MATCH (job)
            MATCH (amazon:Company {name: "Amazon"})
            CREATE (job)-[:OFFERED_BY]->(amazon)

            MATCH (backend:Job {title: "Backend Developer"})
            MATCH (ibm:Company {name: "IBM"})
            CREATE (backend)-[:OFFERED_BY]->(ibm)

            MATCH (backend)
            MATCH (infosys:Company {name: "Infosys"})
            CREATE (backend)-[:OFFERED_BY]->(infosys)

            MATCH (frontend:Job {title: "Frontend Developer"})
            MATCH (google:Company {name: "Google"})
            CREATE (frontend)-[:OFFERED_BY]->(google)

            MATCH (fullstack:Job {title: "Full Stack Developer"})
            MATCH (accenture:Company {name: "Accenture"})
            CREATE (fullstack)-[:OFFERED_BY]->(accenture)

            MATCH (devops:Job {title: "DevOps Engineer"})
            MATCH (wipro:Company {name: "Wipro"})
            CREATE (devops)-[:OFFERED_BY]->(wipro)

            MATCH (cloud:Job {title: "Cloud Engineer"})
            MATCH (amazon2:Company {name: "Amazon"})
            CREATE (cloud)-[:OFFERED_BY]->(amazon2)
        `);

        // Job → required skills
        await session.run(`
            MATCH (job:Job {title: "Software Developer"})
            MATCH (java:Skill {name: "Java"})
            CREATE (job)-[:REQUIRES]->(java)

            MATCH (job)
            MATCH (dsa:Skill {name: "Data Structures"})
            CREATE (job)-[:REQUIRES]->(dsa)

            MATCH (backend:Job {title: "Backend Developer"})
            MATCH (spring:Skill {name: "Spring Boot"})
            CREATE (backend)-[:REQUIRES]->(spring)

            MATCH (backend)
            MATCH (sql:Skill {name: "SQL"})
            CREATE (backend)-[:REQUIRES]->(sql)

            MATCH (frontend:Job {title: "Frontend Developer"})
            MATCH (react:Skill {name: "React"})
            CREATE (frontend)-[:REQUIRES]->(react)

            MATCH (fullstack:Job {title: "Full Stack Developer"})
            MATCH (js:Skill {name: "JavaScript"})
            CREATE (fullstack)-[:REQUIRES]->(js)

            MATCH (fullstack)
            MATCH (node:Skill {name: "Node.js"})
            CREATE (fullstack)-[:REQUIRES]->(node)

            MATCH (devops:Job {title: "DevOps Engineer"})
            MATCH (docker:Skill {name: "Docker"})
            CREATE (devops)-[:REQUIRES]->(docker)

            MATCH (cloud:Job {title: "Cloud Engineer"})
            MATCH (aws:Skill {name: "AWS"})
            CREATE (cloud)-[:REQUIRES]->(aws)

            MATCH (ml:Job {title: "ML Engineer"})
            MATCH (machine:Skill {name: "Machine Learning"})
            CREATE (ml)-[:REQUIRES]->(machine)

            MATCH (data:Job {title: "Data Analyst"})
            MATCH (sql2:Skill {name: "SQL"})
            CREATE (data)-[:REQUIRES]->(sql2)
        `);

        // Skill prerequisites
        await session.run(`
            MATCH (java:Skill {name: "Java"})
            MATCH (dsa:Skill {name: "Data Structures"})
            CREATE (dsa)-[:PREREQUISITE_OF]->(java)

            MATCH (java)
            MATCH (spring:Skill {name: "Spring Boot"})
            CREATE (java)-[:PREREQUISITE_OF]->(spring)

            MATCH (spring)
            MATCH (rest:Skill {name: "REST API"})
            CREATE (spring)-[:PREREQUISITE_OF]->(rest)

            MATCH (rest)
            MATCH (docker:Skill {name: "Docker"})
            CREATE (rest)-[:PREREQUISITE_OF]->(docker)
        `);

        // Company → Industry
        await session.run(`
            MATCH (microsoft:Company {name: "Microsoft"})
            MATCH (tech:Industry {name: "Technology"})
            CREATE (microsoft)-[:BELONGS_TO]->(tech)

            MATCH (amazon:Company {name: "Amazon"})
            MATCH (ecommerce:Industry {name: "E-Commerce"})
            CREATE (amazon)-[:BELONGS_TO]->(ecommerce)

            MATCH (google:Company {name: "Google"})
            MATCH (ai:Industry {name: "Artificial Intelligence"})
            CREATE (google)-[:BELONGS_TO]->(ai)

            MATCH (infosys:Company {name: "Infosys"})
            MATCH (consulting:Industry {name: "Consulting"})
            CREATE (infosys)-[:BELONGS_TO]->(consulting)
        `);

        console.log("🎉 Database seeded successfully!");

    } catch (error) {
        console.error("❌ Seed failed:");
        console.error(error);
    } finally {
        await session.close();
        await driver.close();
    }
}

seedDatabase();