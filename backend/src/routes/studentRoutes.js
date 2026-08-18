const express = require("express");
const router = express.Router();

const { driver } = require("../config/database");


// Create a student with skills
router.post("/students", async (req, res) => {
    const { name, education, skills = [] } = req.body;

    if (!name) {
        return res.status(400).json({
            error: "Student name is required"
        });
    }

    const session = driver.session();

    try {
        const result = await session.run(
            `
            MERGE (s:Student {name: $name})
            SET s.education = $education

            WITH s

            UNWIND $skills AS skillName

            MATCH (skill:Skill {name: skillName})

            MERGE (s)-[:HAS_SKILL]->(skill)

            RETURN s,
                   collect(skill.name) AS skills
            `,
            {
                name,
                education: education || "B.Tech",
                skills
            }
        );

        const record = result.records[0];

        res.status(201).json({
            message: "Student created successfully",
            student: record.get("s").properties,
            skills: record.get("skills")
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to create student",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


// Get all students
router.get("/students", async (req, res) => {
    const session = driver.session();

    try {
        const result = await session.run(`
            MATCH (s:Student)
            OPTIONAL MATCH (s)-[:HAS_SKILL]->(skill:Skill)

            RETURN
                s.name AS name,
                s.education AS education,
                collect(skill.name) AS skills

            ORDER BY s.name
        `);

        const students = result.records.map(record => ({
            name: record.get("name"),
            education: record.get("education"),
            skills: record.get("skills")
        }));

        res.json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch students"
        });

    } finally {
        await session.close();
    }
});


module.exports = router;