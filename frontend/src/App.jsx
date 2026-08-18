import { useState } from "react";
import "./App.css";
import CareerGraph from "./CareerGraph";

const API_URL = "http://localhost:5001/api";

function App() {
  const [name, setName] = useState("Demo Student");
  const [education, setEducation] = useState("B.Tech CSE");
  const [skillsInput, setSkillsInput] = useState(
    "Java, SQL, Git, Data Structures"
  );

  const [recommendations, setRecommendations] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);

  const [careerSearch, setCareerSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [gapLoading, setGapLoading] = useState(false);
  const [error, setError] = useState("");

  // --------------------------------------------------
  // GET SKILLS
  // --------------------------------------------------

  const getSkills = () => {
    return skillsInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  };

  // --------------------------------------------------
  // FILTER CAREERS
  // --------------------------------------------------

  const filteredRecommendations = recommendations.filter((career) => {
    const search = careerSearch.toLowerCase().trim();

    if (!search) {
      return true;
    }

    return (
      career.career.toLowerCase().includes(search) ||
      career.experienceLevel.toLowerCase().includes(search) ||
      career.skills.some((skill) =>
        skill.toLowerCase().includes(search)
      ) ||
      career.companies.some((company) =>
        company.toLowerCase().includes(search)
      )
    );
  });

  // --------------------------------------------------
  // ANALYZE CAREER
  // --------------------------------------------------

  const analyzeCareer = async () => {
    setLoading(true);
    setError("");
    setRecommendations([]);
    setSelectedCareer(null);
    setCareerSearch("");

    try {
      const skills = getSkills();

      if (!name.trim()) {
        throw new Error("Please enter your name.");
      }

      if (skills.length === 0) {
        throw new Error("Please enter at least one skill.");
      }

      // Create / update student
      const studentResponse = await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          education,
          skills,
        }),
      });

      if (!studentResponse.ok) {
        const data = await studentResponse.json();

        throw new Error(
          data.message || "Failed to create student."
        );
      }

      // Get recommendations
      const recommendationResponse = await fetch(
        `${API_URL}/recommend/${encodeURIComponent(name.trim())}`
      );

      const recommendationData =
        await recommendationResponse.json();

      if (!recommendationResponse.ok) {
        throw new Error(
          recommendationData.message ||
            "No recommendations found."
        );
      }

      setRecommendations(
        recommendationData.recommendations || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // SKILL GAP
  // --------------------------------------------------

  const getSkillGap = async (career) => {
    setGapLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/skill-gap/${encodeURIComponent(
          name.trim()
        )}/${encodeURIComponent(career)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to calculate skill gap."
        );
      }

      setSelectedCareer(data);

      // Scroll to skill gap section
      setTimeout(() => {
        document
          .getElementById("skill-gap-section")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    } catch (err) {
      setError(err.message);
    } finally {
      setGapLoading(false);
    }
  };

  // --------------------------------------------------
  // MATCH COLOR
  // --------------------------------------------------

  const getMatchClass = (percentage) => {
    if (percentage >= 80) {
      return "match-high";
    }

    if (percentage >= 50) {
      return "match-medium";
    }

    return "match-low";
  };

  // --------------------------------------------------
  // CLEAR SEARCH
  // --------------------------------------------------

  const clearSearch = () => {
    setCareerSearch("");
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="app">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="header">

        <div className="brand">

          <div className="brand-icon">
            CG
          </div>

          <div>
            <h1>CareerGraph</h1>

            <p>
              Graph-powered career discovery
            </p>
          </div>

        </div>

        <div className="status">

          <span className="status-dot"></span>

          CognoDB Connected

        </div>

      </header>


      <main className="container">

        {/* =================================================
            HERO
        ================================================= */}

        <section className="hero-section">

          <div className="hero-badge">
            AI + GRAPH INTELLIGENCE
          </div>

          <h2>
            Discover the career path
            <span> built around your skills.</span>
          </h2>

          <p>
            CareerGraph analyzes your skills against
            career requirements and reveals the roles
            you're best prepared for.
          </p>

        </section>


        {/* =================================================
            PROFILE
        ================================================= */}

        <section className="profile-card">

          <div className="section-heading">

            <div>

              <span className="step">
                01
              </span>

              <h3>
                Your Profile
              </h3>

            </div>

            <span className="required">
              Required
            </span>

          </div>


          <div className="form-grid">

            {/* NAME */}

            <div className="field">

              <label>
                Student Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Enter your name"
              />

            </div>


            {/* EDUCATION */}

            <div className="field">

              <label>
                Education
              </label>

              <input
                type="text"
                value={education}
                onChange={(e) =>
                  setEducation(e.target.value)
                }
                placeholder="e.g. B.Tech CSE"
              />

            </div>


            {/* SKILLS */}

            <div className="field full-width">

              <label>
                Your Skills
              </label>

              <input
                type="text"
                value={skillsInput}
                onChange={(e) =>
                  setSkillsInput(e.target.value)
                }
                placeholder="Java, SQL, Git, Data Structures"
              />

              <small>
                Enter skills separated by commas.
              </small>


              <div className="skill-preview">

                {getSkills().map((skill) => (

                  <span
                    className="skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          </div>


          {/* ANALYZE BUTTON */}

          <button
            className="analyze-button"
            onClick={analyzeCareer}
            disabled={loading}
          >

            {loading ? (

              <>
                <span className="spinner"></span>

                Analyzing Career Graph...
              </>

            ) : (

              <>
                Find My Career Path

                <span className="arrow">
                  →
                </span>
              </>

            )}

          </button>

        </section>


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <div className="error-box">

            <span>
              ⚠
            </span>

            <div>

              <strong>
                Something went wrong
              </strong>

              <p>
                {error}
              </p>

            </div>

          </div>

        )}


        {/* =================================================
            CAREER RECOMMENDATIONS
        ================================================= */}

        {recommendations.length > 0 && (

          <section className="results-section">

            <div className="results-header">

              <div>

                <span className="step">
                  02
                </span>

                <h3>
                  Career Recommendations
                </h3>

                <p>
                  Based on your current skills
                  and the CareerGraph knowledge graph.
                </p>

              </div>


              <div className="result-count">

                {filteredRecommendations.length}

                <span>
                  careers
                </span>

              </div>

            </div>


            {/* SEARCH */}

            <div className="career-search">

              <input
                type="text"
                value={careerSearch}
                onChange={(e) =>
                  setCareerSearch(e.target.value)
                }
                placeholder="Search careers, skills or companies..."
              />

              {careerSearch && (

                <button
                  type="button"
                  onClick={clearSearch}
                  className="clear-search"
                >
                  ×
                </button>

              )}

            </div>


            {/* SEARCH INFO */}

            {careerSearch && (

              <div className="search-info">

                Showing{" "}
                <strong>
                  {filteredRecommendations.length}
                </strong>{" "}
                of{" "}
                <strong>
                  {recommendations.length}
                </strong>{" "}
                careers for{" "}
                <strong>
                  "{careerSearch}"
                </strong>

              </div>

            )}


            {/* CAREER CARDS */}

            <div className="career-grid">

              {filteredRecommendations.length === 0 && (

                <div className="no-search-results">

                  <div className="empty-icon">
                    🔍
                  </div>

                  <h4>
                    No careers found
                  </h4>

                  <p>
                    Try searching for another career,
                    skill, or company.
                  </p>

                </div>

              )}


              {filteredRecommendations.map(
                (career, index) => (

                  <article
                    className="career-card"
                    key={career.career}
                  >

                    {/* TOP */}

                    <div className="career-top">

                      <div className="rank">
                        #{index + 1}
                      </div>

                      <div
                        className={`match ${getMatchClass(
                          career.matchPercentage
                        )}`}
                      >
                        {career.matchPercentage}%
                      </div>

                    </div>


                    {/* CAREER NAME */}

                    <h4>
                      {career.career}
                    </h4>


                    {/* META */}

                    <div className="career-meta">

                      <span>
                        ₹
                        {(
                          career.salary / 100000
                        ).toFixed(1)}
                        {" "}LPA
                      </span>

                      <span>
                        {career.experienceLevel}
                      </span>

                    </div>


                    {/* PROGRESS */}

                    <div className="progress-container">

                      <div
                        className={`progress-bar ${getMatchClass(
                          career.matchPercentage
                        )}`}
                        style={{
                          width: `${career.matchPercentage}%`,
                        }}
                      ></div>

                    </div>


                    {/* MATCHING SKILLS */}

                    <div className="skills-section">

                      <p className="label">
                        Matching Skills
                      </p>

                      {career.skills.length > 0 ? (

                        <div className="mini-skills">

                          {career.skills.map(
                            (skill) => (

                              <span
                                className="matching-skill"
                                key={skill}
                              >
                                ✓ {skill}
                              </span>

                            )
                          )}

                        </div>

                      ) : (

                        <span className="no-match">
                          No matching skills yet
                        </span>

                      )}

                    </div>


                    {/* COMPANIES */}

                    <div className="companies">

                      <p className="label">
                        Companies
                      </p>

                      {career.companies.length > 0 ? (

                        <div className="company-list">

                          {career.companies.map(
                            (company) => (

                              <span key={company}>
                                {company}
                              </span>

                            )
                          )}

                        </div>

                      ) : (

                        <span className="no-match">
                          No company data available
                        </span>

                      )}

                    </div>


                    {/* SKILL GAP */}

                    <button
                      className="gap-button"
                      onClick={() =>
                        getSkillGap(career.career)
                      }
                      disabled={gapLoading}
                    >

                      {gapLoading
                        ? "Loading..."
                        : "View Skill Gap"}

                      <span>
                        →
                      </span>

                    </button>

                  </article>

                )
              )}

            </div>

          </section>

        )}


        {/* =================================================
            SKILL GAP
        ================================================= */}

        {selectedCareer && (

          <section
            className="gap-section"
            id="skill-gap-section"
          >

            <div className="results-header">

              <div>

                <span className="step">
                  03
                </span>

                <h3>
                  Skill Gap Analysis
                </h3>

                <p>
                  What you already know and what
                  you need to learn for{" "}

                  <strong>
                    {selectedCareer.career}
                  </strong>.
                </p>

              </div>

            </div>


            <div className="gap-grid">

              {/* EXISTING SKILLS */}

              <div className="gap-card existing">

                <div className="gap-icon">
                  ✓
                </div>

                <h4>
                  You already have
                </h4>


                {selectedCareer.existingSkills.length >
                0 ? (

                  <div className="gap-list">

                    {selectedCareer.existingSkills.map(
                      (skill) => (

                        <div
                          key={skill}
                          className="gap-item"
                        >

                          <span>
                            ✓
                          </span>

                          {skill}

                        </div>

                      )
                    )}

                  </div>

                ) : (

                  <p>
                    No matching skills yet.
                  </p>

                )}

              </div>


              {/* MISSING SKILLS */}

              <div className="gap-card missing">

                <div className="gap-icon">
                  +
                </div>

                <h4>
                  Skills to learn
                </h4>


                {selectedCareer.missingSkills.length >
                0 ? (

                  <div className="gap-list">

                    {selectedCareer.missingSkills.map(
                      (skill) => (

                        <div
                          key={skill}
                          className="gap-item"
                        >

                          <span>
                            +
                          </span>

                          {skill}

                        </div>

                      )
                    )}

                  </div>

                ) : (

                  <p>
                    Great! You already have
                    all the required skills.
                  </p>

                )}

              </div>

            </div>

                  </section>

      )}

      {/* =================================================
          LEARNING ROADMAP
      ================================================= */}

      {selectedCareer && (

        <section className="gap-section">

          <div className="results-header">

            <div>

              <span className="step">
                04
              </span>

              <h3>
                Learning Roadmap
              </h3>

              <p>
                Follow these steps to prepare for{" "}
                <strong>
                  {selectedCareer.career}
                </strong>.
              </p>

            </div>

          </div>


          <div className="roadmap">

            {/* STEP 1 */}

            <div className="roadmap-item">

              <div className="roadmap-number">
                1
              </div>

              <div className="roadmap-content">

                <span className="roadmap-status">
                  CURRENT SKILLS
                </span>

                <h4>
                  Strengthen your existing skills
                </h4>

                <div className="roadmap-skills">

                  {selectedCareer.existingSkills.length > 0 ? (

                    selectedCareer.existingSkills.map(
                      (skill) => (

                        <span
                          className="roadmap-skill existing"
                          key={skill}
                        >
                          ✓ {skill}
                        </span>

                      )
                    )

                  ) : (

                    <span className="roadmap-skill">
                      Start with the fundamentals
                    </span>

                  )}

                </div>

              </div>

            </div>


            {/* STEP 2 */}

            <div className="roadmap-line"></div>


            {/* STEP 3 */}

            <div className="roadmap-item">

              <div className="roadmap-number">
                2
              </div>

              <div className="roadmap-content">

                <span className="roadmap-status">
                  SKILLS TO LEARN
                </span>

                <h4>
                  Build the missing skills
                </h4>

                <div className="roadmap-skills">

                  {selectedCareer.missingSkills.length > 0 ? (

                    selectedCareer.missingSkills.map(
                      (skill) => (

                        <span
                          className="roadmap-skill missing"
                          key={skill}
                        >
                          + {skill}
                        </span>

                      )
                    )

                  ) : (

                    <span className="roadmap-skill ready">
                      ✓ No additional skills required
                    </span>

                  )}

                </div>

              </div>

            </div>


            {/* CONNECTOR */}

            <div className="roadmap-line"></div>


            {/* FINAL STEP */}

            <div className="roadmap-item final">

              <div className="roadmap-number">
                🎯
              </div>

              <div className="roadmap-content">

                <span className="roadmap-status">
                  CAREER TARGET
                </span>

                <h4>
                  {selectedCareer.career}
                </h4>

                <p>
                  Complete the required skills and
                  build projects to become career-ready.
                </p>

              </div>

            </div>

          </div>

        </section>

      )}


      {/* =================================================
          INTERACTIVE GRAPH
      ================================================= */}
        

        <section className="gap-section">

          <div className="results-header">

            <div>

              <span className="step">
                05
              </span>

              <h3>
                Interactive Career Graph
              </h3>

              <p>
                Explore how students, skills,
                technologies, careers, and
                companies are connected.
              </p>

            </div>

          </div>


          <CareerGraph />

        </section>


        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {!loading &&
          recommendations.length === 0 &&
          !error && (

            <section className="empty-state">

              <div className="empty-icon">
                ⌁
              </div>

              <h3>
                Your career map starts here
              </h3>

              <p>
                Enter your skills above and let
                the graph find the careers
                connected to your experience.
              </p>

            </section>

          )}

      </main>


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer>

        <span>
          CareerGraph
        </span>

        <span>
          Powered by CognoDB + Neo4j Driver
        </span>

      </footer>

    </div>
  );
}

export default App;