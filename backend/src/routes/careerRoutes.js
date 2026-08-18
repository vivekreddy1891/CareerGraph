const express = require("express");
const router = express.Router();

const { driver } = require("../config/database");

// --------------------------------------------------
// GET ALL CAREERS
// --------------------------------------------------

router.get("/careers", async (req, res) => {
    const session = driver.session();

    try {
        const result = await session.run(`
            MATCH (job:Job)
            RETURN
                job.title AS title,
                job.salary AS salary,
                job.experienceLevel AS experienceLevel
            ORDER BY job.title
        `);

        const careers = result.records.map(record => ({
            title: record.get("title"),
            salary: Number(record.get("salary")),
            experienceLevel: record.get("experienceLevel")
        }));

        res.json(careers);

    } catch (error) {
        console.error("Failed to fetch careers:", error);

        res.status(500).json({
            error: "Failed to fetch careers",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


// --------------------------------------------------
// CAREER RECOMMENDATION
// Student → Skill → Technology → Job → Company
// --------------------------------------------------

router.get("/recommend/:studentName", async (req, res) => {
    const { studentName } = req.params;

    const session = driver.session();

    try {
        const result = await session.run(
            `
            MATCH (student:Student {name: $studentName})
            MATCH (job:Job)
            OPTIONAL MATCH (job)-[:REQUIRES]->(requiredSkill:Skill)
            OPTIONAL MATCH (student)-[:HAS_SKILL]->(ownedSkill:Skill)

            WITH
                student,
                job,
                COLLECT(DISTINCT requiredSkill.name) AS requiredSkills,
                COLLECT(DISTINCT ownedSkill.name) AS ownedSkills

            WITH
                student,
                job,
                requiredSkills,
                ownedSkills,
                [skill IN requiredSkills
                    WHERE skill IN ownedSkills] AS matchingSkillList

            OPTIONAL MATCH (job)-[:OFFERED_BY]->(company:Company)

            RETURN
                job.title AS career,
                job.salary AS salary,
                job.experienceLevel AS experienceLevel,
                matchingSkillList AS skills,
                requiredSkills,
                COLLECT(DISTINCT company.name) AS companies

            ORDER BY SIZE(matchingSkillList) DESC
            `,
            {
                studentName
            }
        );

        if (result.records.length === 0) {
            return res.status(404).json({
                message: "No career recommendations found"
            });
        }

        const recommendations = result.records.map(record => {
            const matchingSkills = record.get("skills");
            const requiredSkills = record.get("requiredSkills");

            const matchPercentage =
                requiredSkills.length > 0
                    ? Math.round(
                        (matchingSkills.length / requiredSkills.length) * 100
                    )
                    : 0;

            return {
                career: record.get("career"),
                salary: Number(record.get("salary")),
                experienceLevel: record.get("experienceLevel"),
                matchPercentage,
                matchingSkills: matchingSkills.length,
                skills: matchingSkills,
                requiredSkills,
                companies: record.get("companies")
            };
        });

        res.json({
            student: studentName,
            recommendations
        });

    } catch (error) {
        console.error("Failed to generate recommendations:", error);

        res.status(500).json({
            error: "Failed to generate recommendations",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


// --------------------------------------------------
// SKILL GAP ANALYSIS
// --------------------------------------------------

router.get("/skill-gap/:studentName/:career", async (req, res) => {

    const { studentName, career } = req.params;

    const session = driver.session();

    try {
        const result = await session.run(
            `
            MATCH (student:Student {name: $studentName})
            MATCH (job:Job {title: $career})

            MATCH (job)-[:REQUIRES]->(requiredSkill:Skill)

            OPTIONAL MATCH
                (student)-[:HAS_SKILL]->(ownedSkill:Skill)

            WITH
                requiredSkill,
                COLLECT(DISTINCT ownedSkill.name) AS ownedSkills

            RETURN
                requiredSkill.name AS skill,
                CASE
                    WHEN requiredSkill.name IN ownedSkills
                    THEN true
                    ELSE false
                END AS alreadyHave

            ORDER BY alreadyHave DESC, skill
            `,
            {
                studentName,
                career
            }
        );

        if (result.records.length === 0) {
            return res.status(404).json({
                message: "Career or required skills not found"
            });
        }

        const skills = result.records.map(record => ({
            skill: record.get("skill"),
            alreadyHave: record.get("alreadyHave")
        }));

        const missingSkills = skills
            .filter(item => !item.alreadyHave)
            .map(item => item.skill);

        const existingSkills = skills
            .filter(item => item.alreadyHave)
            .map(item => item.skill);

        res.json({
            student: studentName,
            career,
            existingSkills,
            missingSkills,
            allRequiredSkills: skills
        });

    } catch (error) {
        console.error("Failed to calculate skill gap:", error);

        res.status(500).json({
            error: "Failed to calculate skill gap",
            message: error.message
        });

    } finally {
        await session.close();
    }
});


module.exports = router;