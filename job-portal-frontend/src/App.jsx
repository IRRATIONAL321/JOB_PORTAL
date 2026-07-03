import './App.css'

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">JobBridge</div>
        <nav className="nav-links">
          <a href="#jobs">Jobs</a>
          <a href="#resume">Resume</a>
          <a href="#features">Why us</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">Resume & Job Portal</span>
            <h1>Build your career and hire the right talent in one place.</h1>
            <p>
              Post resumes, browse jobs, and match with employers using a clean,
              modern portal made for your project.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#resume">
                Post Resume
              </a>
              <a className="button secondary" href="#jobs">
                Browse Jobs
              </a>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>150+</strong>
              <span>Jobs listed</span>
            </div>
            <div className="stat-card">
              <strong>120</strong>
              <span>Resumes submitted</span>
            </div>
            <div className="stat-card">
              <strong>24/7</strong>
              <span>Job alerts</span>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="feature-card">
            <h2>Post Your Resume</h2>
            <p>
              Share your skills, experience, and availability so recruiters can
              discover you faster.
            </p>
          </div>
          <div className="feature-card">
            <h2>Search Jobs</h2>
            <p>
              Explore relevant listings, filter by role, location, and remote
              options.
            </p>
          </div>
          <div className="feature-card">
            <h2>Track Matches</h2>
            <p>
              See the best opportunities, track applications, and stay in control
              of your job search.
            </p>
          </div>
        </section>

        <section className="workflow">
          <h2>How it works</h2>
          <div className="steps">
            <div className="step-item">
              <strong>1</strong>
              <div>
                <h3>Create Profile</h3>
                <p>Add your resume details, skills, and story in one profile.</p>
              </div>
            </div>
            <div className="step-item">
              <strong>2</strong>
              <div>
                <h3>Match to Jobs</h3>
                <p>Browse curated roles and connect with companies that need you.</p>
              </div>
            </div>
            <div className="step-item">
              <strong>3</strong>
              <div>
                <h3>Apply with Confidence</h3>
                <p>Submit applications and get updates from employers quickly.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Built for your project collaboration. Launch a polished job portal
          experience today.
        </p>
      </footer>
    </div>
  )
}

export default App
