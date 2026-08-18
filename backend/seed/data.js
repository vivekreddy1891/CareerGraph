const skills = [
    { name: "Java", category: "Programming" },
    { name: "Python", category: "Programming" },
    { name: "C++", category: "Programming" },
    { name: "JavaScript", category: "Programming" },
    { name: "SQL", category: "Database" },
    { name: "HTML", category: "Frontend" },
    { name: "CSS", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Spring Boot", category: "Backend" },
    { name: "REST API", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "Git", category: "Tools" },
    { name: "Docker", category: "DevOps" },
    { name: "AWS", category: "Cloud" },
    { name: "Data Structures", category: "CS Fundamentals" },
    { name: "Algorithms", category: "CS Fundamentals" },
    { name: "Machine Learning", category: "AI" },
    { name: "Communication", category: "Soft Skills" },
    { name: "Linux", category: "Operating Systems" }
];

const technologies = [
    { name: "Java Development", category: "Backend" },
    { name: "Python Development", category: "Backend" },
    { name: "React Development", category: "Frontend" },
    { name: "Node.js Development", category: "Backend" },
    { name: "Spring Ecosystem", category: "Backend" },
    { name: "Cloud Computing", category: "Cloud" },
    { name: "DevOps", category: "DevOps" },
    { name: "Machine Learning", category: "AI" }
];

const jobs = [
    {
        title: "Software Developer",
        salary: 700000,
        experienceLevel: "Entry Level"
    },
    {
        title: "Backend Developer",
        salary: 800000,
        experienceLevel: "Entry Level"
    },
    {
        title: "Frontend Developer",
        salary: 650000,
        experienceLevel: "Entry Level"
    },
    {
        title: "Full Stack Developer",
        salary: 900000,
        experienceLevel: "Entry Level"
    },
    {
        title: "Data Analyst",
        salary: 650000,
        experienceLevel: "Entry Level"
    },
    {
        title: "Data Scientist",
        salary: 1000000,
        experienceLevel: "Mid Level"
    },
    {
        title: "ML Engineer",
        salary: 1100000,
        experienceLevel: "Mid Level"
    },
    {
        title: "DevOps Engineer",
        salary: 950000,
        experienceLevel: "Mid Level"
    },
    {
        title: "Cloud Engineer",
        salary: 1000000,
        experienceLevel: "Mid Level"
    },
    {
        title: "Java Developer",
        salary: 750000,
        experienceLevel: "Entry Level"
    }
];

const companies = [
    {
        name: "Microsoft",
        location: "Hyderabad",
        size: "Large"
    },
    {
        name: "Amazon",
        location: "Hyderabad",
        size: "Large"
    },
    {
        name: "Google",
        location: "Bangalore",
        size: "Large"
    },
    {
        name: "Infosys",
        location: "Hyderabad",
        size: "Large"
    },
    {
        name: "TCS",
        location: "Hyderabad",
        size: "Large"
    },
    {
        name: "Wipro",
        location: "Hyderabad",
        size: "Large"
    },
    {
        name: "Accenture",
        location: "Bangalore",
        size: "Large"
    },
    {
        name: "IBM",
        location: "Bangalore",
        size: "Large"
    }
];

const industries = [
    "Technology",
    "FinTech",
    "E-Commerce",
    "Cloud Computing",
    "Consulting",
    "Artificial Intelligence"
];

const courses = [
    {
        name: "Java Programming",
        platform: "Coursera"
    },
    {
        name: "Data Structures and Algorithms",
        platform: "Udemy"
    },
    {
        name: "React Development",
        platform: "Udemy"
    },
    {
        name: "Spring Boot Masterclass",
        platform: "Udemy"
    },
    {
        name: "AWS Cloud Fundamentals",
        platform: "AWS"
    },
    {
        name: "Machine Learning",
        platform: "Coursera"
    },
    {
        name: "Docker Fundamentals",
        platform: "Docker"
    }
];

module.exports = {
    skills,
    technologies,
    jobs,
    companies,
    industries,
    courses
};