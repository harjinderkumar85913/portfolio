import Image from "next/image";

export default function Home() {
  return (
    <>
      <>
        <header
          id="header"
          className="header dark-background d-flex flex-column justify-content-center"
        >
          <i className="header-toggle d-xl-none bi bi-list" />
          <div className="header-container d-flex flex-column align-items-start">
            <nav id="navmenu" className="navmenu">
              <ul>
                <li>
                  <a href="#hero" className="active">
                    <i className="bi bi-house navicon" />
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about">
                    <i className="bi bi-person navicon" /> About
                  </a>
                </li>
                <li>
                  <a href="#resume">
                    <i className="bi bi-file-earmark-text navicon" /> Resume
                  </a>
                </li>
                <li>
                  <a href="#portfolio">
                    <i className="bi bi-images navicon" /> Portfolio
                  </a>
                </li>


                <li>
                  <a href="#contact">
                    <i className="bi bi-envelope navicon" /> Contact
                  </a>
                </li>
              </ul>
            </nav>
           
          </div>
        </header>
        <main className="main">
          {/* Hero Section */}
          <section
            id="hero"
            className="hero section"
            role="banner"
            aria-label="Harjinder Kumar - Full Stack Developer Portfolio"
          >
            {/* Background Elements */}
            <div className="background-elements" aria-hidden="true">
              <div className="bg-circle circle-1" />
              <div className="bg-circle circle-2" />
            </div>

            <div className="hero-content">
              <div className="container">
                <div className="row align-items-center">
                  {/* Left Side - Text Content */}
                  <div className="col-lg-6" data-aos-delay={100}>
                    <header className="hero-text">
                      <h1>
                        <span itemProp="name">Harjinder</span>
                        <span className="accent-text"> Kumar</span>
                      </h1>
                      <h2 className="mb-3" itemProp="jobTitle">
                        Full Stack Developer
                      </h2>

                      <p className="description" itemProp="description">
                        I’m a <strong>Full Stack Developer</strong> passionate about building
                        scalable, high-performance <strong>web applications</strong> using
                        modern technologies like <strong>React.js</strong>, <strong>Next.js</strong>,{" "}
                        <strong>Node.js</strong>, and <strong>MongoDB</strong>. I specialize in
                        creating user-friendly, responsive, and visually appealing digital
                        experiences optimized for performance and SEO.
                      </p>

                      {/* Social Links */}
                      <nav
                        className="social-links mt-4"
                        aria-label="Social media and contact links"
                      >
                        <a
                          href="https://github.com/harjinderkumar85913"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Visit GitHub profile of Harjinder Kumar"
                          className="me-3"
                        >
                          <i className="bi bi-github" aria-hidden="true" />
                        </a>

                        <a
                          href="mailto:harjinderkumar85913@gmail.com"
                          aria-label="Send an email to Harjinder Kumar"
                          className="me-3"
                        >
                          <i className="bi bi-envelope-fill" aria-hidden="true" />
                        </a>

                        <a
                          href="#contact"
                          aria-label="Go to contact section"
                          className="me-3"
                        >
                          <i className="bi bi-phone" aria-hidden="true" />
                        </a>
                      </nav>
                    </header>
                  </div>

                  {/* Right Side - Profile Image */}
                  <div className="col-lg-6" data-aos-delay={200}>
                    <div className="hero-visual">
                      <figure
                        className="profile-container"
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "420px",
                          borderRadius: "30px",
                          overflow: "hidden",
                        }}
                      >
                        <Image
                          src="/assets/img/profile/harjinder.png"
                          alt="Harjinder Kumar - Full Stack Developer"
                          className="profile-image"
                          fill
                          style={{
                            objectFit: "cover",
                            borderRadius: "30px",
                            zIndex: 2,
                          }}
                          priority
                        />
                        <figcaption className="visually-hidden">
                          Portrait of Harjinder Kumar, Full Stack Developer.
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Data for SEO */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: "Harjinder Kumar",
                  jobTitle: "Full Stack Developer",
                  url: "https://harjinder.online",
                  email: "harjinderkumar85913@gmail.com",
                  image: "https://your-portfolio-url.com/assets/img/profile/harjinder.png",
                  sameAs: [
                    "https://github.com/harjinderkumar85913",
                    "mailto:harjinderkumar85913@gmail.com",
                  ],
                  description:
                    "Full Stack Developer skilled in React.js, Next.js, Node.js, and MongoDB, creating responsive and SEO-optimized web applications.",
                }),
              }}
            />
          </section>


          {/* /Hero Section */}
          {/* About Section */}
          <section
            id="about"
            className="about section"
            itemScope
            itemType="https://schema.org/Person"
            aria-label="About Harjinder Kumar - Full Stack Developer from Hoshiarpur, Punjab"
          >
            <div className="container" data-aos-delay={100}>
              <div className="row">
                {/* Profile Card */}
                <div className="col-lg-5" data-aos-delay={200}>
                  <div className="profile-card shadow-sm rounded-4">
                    <div className="profile-header position-relative">
                      <div className="profile-image">
                         <img
                          src="/assets/img/profile/harjinder.png"
                          alt="Harjinder Kumar - Full Stack Web Developer from Hoshiarpur"
                          className="img-fluid rounded-4"
                          itemProp="image"
                        />
                      </div>
                      <div className="profile-badge" aria-label="Verified Developer">
                        <i className="bi bi-check-circle-fill text-success" />
                      </div>
                    </div>

                    <div className="profile-content text-center p-3">
                      <h3 className="fw-bold mb-1" itemProp="name">
                        Harjinder Kumar
                      </h3>
                      <p className="profession text-muted" itemProp="jobTitle">
                        Full Stack Web Developer
                      </p>

                      <div className="contact-links mt-3 text-start">
                       
                        <a
                          href="tel:+918283964541"
                          className="contact-item d-flex align-items-center mb-2"
                          itemProp="telephone"
                        >
                          <i className="bi bi-telephone me-2 text-success" aria-hidden="true" />
                          +91 82839 64541
                        </a>
                       
                        <div
                          className="contact-item d-flex align-items-center"
                          itemProp="address"
                          itemScope
                          itemType="https://schema.org/PostalAddress"
                        >
                          <i className="bi bi-geo-alt me-2 text-danger" aria-hidden="true" />
                          <span itemProp="addressLocality">Hoshiarpur</span>
                          
                          <span itemProp="addressCountry">India</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About Content */}
                <div className="col-lg-7" data-aos-delay={300}>
                  <div className="about-content">
                    <header className="section-header">
                      <span className="badge-text">Get to Know Me</span>
                      <h2>
                        Turning Ideas Into Scalable <span>Web Solutions</span>
                      </h2>
                    </header>

                    <div className="description" itemProp="description">
                      <p>
                        I’m <strong>Harjinder Kumar</strong>, a passionate{" "}
                        <strong>Full Stack Developer from Hoshiarpur, Punjab</strong>, with
                        hands-on experience in <strong>MERN Stack</strong>,{" "}
                        <strong>Next.js</strong>, and <strong>PHP</strong>. I build
                        <em> scalable, high-performance, and SEO-optimized web applications </em>
                        that deliver modern and engaging digital experiences.
                      </p>
                      <p>
                        Through my internship at <strong>O7 Services</strong>, I’ve gained
                        real-world experience in developing <strong>REST APIs</strong>,
                        authentication systems, <strong>Razorpay payment integration</strong>,
                        and <strong>cloud-based architecture</strong>. I’m driven by
                        <em> innovation, continuous learning, and delivering reliable software
                          solutions </em> for clients and businesses.
                      </p>
                    </div>

                    {/* Stats Section */}
                    <div className="stats-grid mt-4" aria-label="Development statistics">
                      <div className="stat-item" itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                        <div className="stat-number">10+</div>
                        <div className="stat-label">Projects Completed</div>
                      </div>
                      <div className="stat-item">
                        <div className="stat-number">1+</div>
                        <div className="stat-label">Years of Experience</div>
                      </div>
                      <div className="stat-item">
                        <div className="stat-number">100%</div>
                        <div className="stat-label">Commitment to Learning</div>
                      </div>
                    </div>

                    {/* Personal Details */}
                    <div className="details-grid mt-4" aria-label="Personal details">
                      <div className="detail-row">
                        <div className="detail-item">
                          <span className="detail-label">Specialization</span>
                          <span className="detail-value">
                            Full Stack Web Development (MERN, Next.js, PHP)
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Experience Level</span>
                          <span className="detail-value">Intermediate Developer</span>
                        </div>
                      </div>

                      <div className="detail-row">
                        <div className="detail-item">
                          <span className="detail-label">Education</span>
                          <span className="detail-value">
                            Bachelor of Computer Application, Govt. College Hoshiarpur
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Certifications</span>
                          <span className="detail-value">
                            MERN Stack (O7 Services) & Interview Skills (TCS iON)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Data for SEO */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: "Harjinder Kumar",
                  jobTitle: "Full Stack Web Developer",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Hoshiarpur",
                    addressRegion: "Punjab",
                    addressCountry: "India",
                  },
                  email: "harjinderkumar85913@gmail.com",
                  telephone: "+918283964541",
                  url: "https://harjinder.online",
                  sameAs: [
                    "https://github.com/harjinderkumar85913",
                    "mailto:harjinderkumar85913@gmail.com",
                  ],
                  description:
                    "Harjinder Kumar is a Full Stack Web Developer from Hoshiarpur, Punjab specializing in MERN stack, Next.js, and PHP, delivering scalable and SEO-friendly web applications.",
                }),
              }}
            />
          </section>


          {/* /About Section */}
          {/* Stats Section */}
          
          {/* /Stats Section */}
          {/* Skills Section */}
          <section id="skills" className="skills section">
            {/* Section Title */}
            <div className="container section-title">
              <h2>Skills</h2>
              <p>
                Skilled Full Stack Developer with expertise in MERN stack, Next.js, and PHP.
                Experienced in building responsive web applications, REST APIs, and
                integrating payment systems with modern technologies.
              </p>
            </div>

            {/* End Section Title */}
            <div className="container" data-aos-delay={100}>
              <div className="row">
                {/* Frontend Skills */}
                <div className="col-lg-6">
                  <div className="skills-category" data-aos-delay={200}>
                    <h3>Front-end Development</h3>
                    <div className="skills-animation">
                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>HTML / CSS</h4>
                          <span className="skill-percentage">95%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={95}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "95%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Expert in writing clean, semantic HTML and responsive layouts using
                          modern CSS and Bootstrap.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>JavaScript (ES6+)</h4>
                          <span className="skill-percentage">90%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={90}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "90%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Proficient in DOM manipulation, asynchronous programming, and modern
                          frameworks.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>React.js</h4>
                          <span className="skill-percentage">85%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={85}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "85%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Skilled in component-based architecture, hooks, and state
                          management.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>Next.js</h4>
                          <span className="skill-percentage">80%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={80}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "80%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Experience with server-side rendering, API routes, SEO optimization,
                          and static site generation in Next.js.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>Bootstrap</h4>
                          <span className="skill-percentage">90%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={90}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "90%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Proficient in building responsive, mobile-first user interfaces using
                          Bootstrap framework.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Backend Skills */}
                <div className="col-lg-6">
                  <div className="skills-category" data-aos-delay={300}>
                    <h3>Back-end Development</h3>
                    <div className="skills-animation">
                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>Node.js / Express.js</h4>
                          <span className="skill-percentage">85%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={85}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "85%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Experience in building scalable REST APIs, handling middleware, and
                          server-side logic using Express.js.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>PHP</h4>
                          <span className="skill-percentage">80%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={80}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "80%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Developed full-featured web apps with PHP for course and inventory
                          management systems.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>MongoDB</h4>
                          <span className="skill-percentage">85%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={85}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "85%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Skilled in NoSQL database design, Mongoose ORM, and data modeling for
                          large-scale applications.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>MySQL</h4>
                          <span className="skill-percentage">80%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={80}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "80%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Experience in relational database management, query optimization, and
                          secure data transactions.
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <h4>REST APIs & Authentication</h4>
                          <span className="skill-percentage">85%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow={85}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            style={{ width: "85%" }}
                          />
                        </div>
                        <div className="skill-tooltip">
                          Built and secured REST APIs using JWT authentication and middleware
                          in Node.js and Next.js.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* /Skills Section */}
          {/* Resume Section */}
          <section
            id="resume"
            className="resume section"
            itemScope
            itemType="https://schema.org/Person"
            aria-label="Resume of Full Stack Developer Harjinder Kumar from Hoshiarpur, Punjab"
          >
            {/* Section Title */}
            <div className="container section-title">
              <h2>Resume - Harjinder Kumar</h2>
              <p itemProp="description">
                I’m <strong>Harjinder Kumar</strong>, a <strong>Full Stack Developer from Hoshiarpur, Punjab</strong>,
                specializing in the <strong>MERN Stack (MongoDB, Express.js, React, Node.js)</strong> and PHP.
                I build <em>scalable, SEO-optimized web applications</em> with modern UI/UX design, REST APIs,
                authentication, and payment integration using Razorpay.
              </p>
            </div>

            {/* Resume Content */}
            <div className="container" data-aos-delay={100}>
              <div className="row gy-4">
                {/* Left Column */}
                <div className="col-lg-4">
                  <aside className="resume-side" data-aos-delay={100}>
                    <h3>Professional Summary</h3>
                    <p>
                      Full Stack Web Developer with real-world experience in developing and deploying
                      responsive <strong>MERN Stack</strong> and <strong>PHP</strong> applications.
                      Skilled in front-end design, back-end logic, and database optimization using
                      React.js, Next.js, Node.js, and MongoDB.
                    </p>

                    <h3 className="mt-4">Contact Information</h3>
                    <ul className="contact-info list-unstyled">
                      <li>
                        <i className="bi bi-geo-alt" aria-hidden="true" />{" "}
                        <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                          <span itemProp="addressLocality">Hoshiarpur</span>,{" "}
                          <span itemProp="addressRegion">Punjab</span>,{" "}
                          <span itemProp="addressCountry">India</span>
                        </span>
                      </li>
                      <li>
                        <i className="bi bi-envelope" aria-hidden="true" />{" "}
                        <a href="mailto:harjinderkumar85913@gmail.com" itemProp="email">
                          harjinderkumar85913@gmail.com
                        </a>
                      </li>
                      <li>
                        <i className="bi bi-phone" aria-hidden="true" />{" "}
                        <a href="tel:+918283964541" itemProp="telephone">
                          +91 82839 64541
                        </a>
                      </li>
                      <li>
                        <i className="bi bi-github" aria-hidden="true" />{" "}
                        <a
                          href="https://github.com/harjinderkumar85913"
                          target="_blank"
                          rel="noreferrer"
                          itemProp="url"
                        >
                          github.com/harjinderkumar85913
                        </a>
                      </li>
                    </ul>

                    <div className="skills-animation mt-4">
                      <h3 className="mb-3 fw-bold">
                        <i className="bi bi-gear-fill me-2"></i> Technical Skills
                      </h3>

                      <div className="skill-item mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-semibold">
                            Frontend: HTML, CSS, Bootstrap, JavaScript, React.js, Next.js
                          </span>
                          <span>90%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: "90%" }}
                            aria-valuenow={90}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          ></div>
                        </div>
                      </div>

                      <div className="skill-item mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-semibold">Backend: Node.js, Express.js, PHP</span>
                          <span>85%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: "85%" }}
                            aria-valuenow={85}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          ></div>
                        </div>
                      </div>

                      <div className="skill-item mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-semibold">Database: MongoDB, MySQL</span>
                          <span>80%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: "80%" }}
                            aria-valuenow={80}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          ></div>
                        </div>
                      </div>

                      <div className="skill-item">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-semibold">
                            Other: REST APIs, Authentication, Razorpay, Git, GitHub
                          </span>
                          <span>75%</span>
                        </div>
                        <div className="progress">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: "75%" }}
                            aria-valuenow={75}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </aside>
                </div>

                {/* Right Column */}
                <div className="col-lg-8 ps-4 ps-lg-5">
                  <article className="resume-section">
                    <h3>
                      <i className="bi bi-briefcase me-2" />
                      Professional Experience
                    </h3>

                    <div className="resume-item" itemProp="hasOccupation" itemScope itemType="https://schema.org/Occupation">
                      <h4 itemProp="name">MERN Stack Developer (Intern)</h4>
                      <h5 itemProp="worksFor">O7 Services, Hoshiarpur | 6-Month Paid Internship</h5>
                      <ul>
                        <li>Developed real-time MERN stack projects and responsive web applications.</li>
                        <li>Implemented REST APIs, authentication, and secure backend logic.</li>
                        <li>Completed certified MERN Stack training under O7 Services Institute.</li>
                      </ul>
                    </div>

                    <div className="resume-item">
                      <h4>MERN Stack Developer</h4>
                      <h5>1 Year Experience</h5>
                      <ul>
                        <li>Developed full stack web apps using MongoDB, Express.js, React, and Node.js.</li>
                        <li>Integrated Razorpay payments for multiple live projects.</li>
                        <li>Created scalable, modular architectures with strong focus on UI/UX.</li>
                      </ul>
                    </div>
                  </article>

                  {/* Education */}
                  <article className="resume-section" data-aos-delay={200}>
                    <h3>
                      <i className="bi bi-mortarboard me-2" />
                      Education
                    </h3>
                    <div className="resume-item">
                      <h4>Bachelor of Computer Application (BCA)</h4>
                      <h5>Aug 2021 - May 2024</h5>
                      <p className="company">
                        <i className="bi bi-building" /> Government College Hoshiarpur
                      </p>
                      <p>Percentage: 78%</p>
                    </div>
                    <div className="resume-item">
                      <h4>12th (Non-Medical)</h4>
                      <h5>March 2021</h5>
                      <p className="company">
                        <i className="bi bi-building" /> Senior Secondary Residential School for Meritorious Students, Jalandhar
                      </p>
                      <p>Percentage: 86%</p>
                    </div>
                  </article>

                  {/* Certifications */}
                  <article className="resume-section" data-aos-delay={300}>
                    <h3>
                      <i className="bi bi-award me-2" />
                      Certifications
                    </h3>
                    <ul>
                      <li>Certified in MERN Stack (O7 Services Institute)</li>
                      <li>Certified in Interview Skills (TCS iON)</li>
                    </ul>
                  </article>
                </div>
              </div>
            </div>

            {/* Structured Data for SEO */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: "Harjinder Kumar",
                  jobTitle: "Full Stack Web Developer",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Hoshiarpur",
                    addressRegion: "Punjab",
                    addressCountry: "India",
                  },
                  email: "harjinderkumar85913@gmail.com",
                  telephone: "+918283964541",
                  url: "https://harjinder.online.com",
                  sameAs: [
                    "https://github.com/harjinderkumar85913",
                    "mailto:harjinderkumar85913@gmail.com",
                  ],
                  description:
                    "Professional Full Stack Developer resume of Harjinder Kumar from Hoshiarpur, Punjab with MERN stack and PHP experience, certified from O7 Services and TCS iON.",
                  skills: [
                    "React.js",
                    "Next.js",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "MySQL",
                    "REST APIs",
                    "Authentication",
                    "Razorpay Integration",
                    "PHP",
                  ],
                }),
              }}
            />
          </section>


          {/* /Resume Section */}
          {/* Portfolio Section */}
          <section id="portfolio" className="portfolio section">
            {/* Section Title */}
            <div className="container section-title">
              <h2>Portfolio</h2>
              <p>
                A showcase of my full stack projects built using MERN, Next.js, and PHP.
                Each project demonstrates my ability to create scalable, secure, and
                user-friendly web applications with modern technologies and real-world
                features like authentication and Razorpay integration.
              </p>
            </div>
            {/* End Section Title */}

            <div className="container" data-aos-delay={100}>
              <div
                className="isotope-layout"
                data-default-filter="*"
                data-layout="masonry"
                data-sort="original-order"
              >
                <div className="row">
                  <div className="col-lg-3 filter-sidebar">
                    <div
                      className="filters-wrapper"
                      data-aos="fade-right"
                      data-aos-delay={150}
                    >
                      <ul className="portfolio-filters isotope-filters">
                        <li data-filter="*" className="filter-active">
                          All Projects
                        </li>
                        <li data-filter=".filter-mern">MERN Stack</li>
                        <li data-filter=".filter-php">PHP Projects</li>
                        <li data-filter=".filter-next">Next.js</li>
                      </ul>
                    </div>
                  </div>

                  {/* Portfolio Items */}
                  <div className="col-lg-9">
                    <div
                      className="row gy-4 portfolio-container isotope-container"
                      data-aos-delay={200}
                    >
                      {/* Vehicle Rental */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern " style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Vehicle Rental System </h4>


                        </div>
                      </div>

                      {/* Travel Planner */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern" style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Travel Planner</h4>


                        </div>
                      </div>

                      {/* Fund Raiser */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern" style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Fund Raiser Platfrom </h4>


                        </div>
                      </div>

                      {/* Note Sharing App */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern" style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Note Sharing Platform </h4>


                        </div>
                      </div>

                      {/* Real Estate App */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern" style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Real Estate</h4>


                        </div>
                      </div>


                      {/* Event Planner */}
                      <div className="col-lg-6 col-md-6 portfolio-item isotope-item filter-mern" style={{ height: "70px" }}>
                        <div className="portfolio-wrap border border-light">




                          <h4 className="text-light ms-3 mt-3">Event Planner</h4>


                        </div>
                      </div>


                      {/* PHP Projects */}

                      {/* End PHP Projects */}
                    </div>
                    {/* End Portfolio Container */}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* /Portfolio Section */}
          {/* Services Section */}

          {/* /Services Section */}
          {/* Testimonials Section */}

          {/* /Testimonials Section */}
          {/* Contact Section */}
          <section id="contact" className="contact section">
            {/* Section Title */}
            <div className="container section-title">
              <h2>Contact</h2>
              <p>
                Get in touch with <strong>Harjinder Kumar</strong>, a{" "}
                <strong>Full Stack Web Developer in Hoshiarpur, Punjab</strong>.
                Whether you need help with a website, web app, or project consultation —
                feel free to connect through the details below.
              </p>
            </div>

            <div className="container">
              <div className="row g-4 g-lg-5">
                <div className="col-lg-6 mx-auto">
                  <div className="info-box shadow-sm p-4 rounded-4">
                    <h3 className="mb-3 text-center">Contact Information</h3>

                    {/* Location */}
                    <div className="info-item d-flex align-items-start mb-3">
                      <div className="icon-box me-3">
                        <i className="bi bi-geo-alt text-danger fs-4"></i>
                      </div>
                      <div className="content">
                        <h4 className="fw-bold mb-1">Location</h4>
                        <p className="mb-0">Hoshiarpur, Punjab, India</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="info-item d-flex align-items-start mb-3">
                      <div className="icon-box me-3">
                        <i className="bi bi-telephone text-success fs-4"></i>
                      </div>
                      <div className="content">
                        <h4 className="fw-bold mb-1">Phone</h4>
                        <a
                          href="tel:+918283964541"
                          className="text-decoration-none text-dark"
                          aria-label="Phone number of Harjinder Kumar"
                        >
                          +91 82839 64541
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="info-item d-flex align-items-start mb-3">
                      <div className="icon-box me-3">
                        <i className="bi bi-envelope text-primary fs-4"></i>
                      </div>
                      <div className="content">
                        <h4 className="fw-bold mb-1">Email</h4>
                        <a
                          href="mailto:harjinderkumar85913@gmail.com"
                          className="text-decoration-none text-dark"
                          aria-label="Email Harjinder Kumar"
                        >
                          harjinderkumar85913@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* GitHub */}
                    <div className="info-item d-flex align-items-start">
                      <div className="icon-box me-3">
                        <i className="bi bi-github fs-4 text-dark"></i>
                      </div>
                      <div className="content">
                        <h4 className="fw-bold mb-1">GitHub</h4>
                        <a
                          href="https://github.com/harjinderkumar85913"
                          target="_blank"
                          rel="noreferrer"
                          className="text-decoration-none text-dark"
                          aria-label="GitHub profile of Harjinder Kumar"
                        >
                          github.com/harjinderkumar85913
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SEO Structured Data */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  "name": "Harjinder Kumar",
                  "jobTitle": "Full Stack Web Developer",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Hoshiarpur",
                    "addressRegion": "Punjab",
                    "addressCountry": "India",
                  },
                  "email": "mailto:harjinderkumar85913@gmail.com",
                  "telephone": "+918283964541",
                  "url": "https://yourdomain.com",
                  "sameAs": ["https://github.com/harjinderkumar85913"],
                }),
              }}
            />
          </section>

          {/* /Contact Section */}
        </main>
       <footer
  id="footer"
  className="footer position-relative"
 
>
  <div className="container text-center">
    <div className="copyright">
      <p className="mb-0">
        © <span>Copyright</span>{" "}
        <strong className="px-1 sitename" style={{ color: "#0dcaf0" }}>
          Harjinder Kumar
        </strong>{" "}
        <span>All Rights Reserved</span>
      </p>
    </div>
    <div className="credits" style={{ color: "#bbb", marginTop: "10px" }}>
      Designed & Developed by{" "}
      <a
        href="#hero"
        style={{ color: "#0dcaf0", textDecoration: "none" }}
      >
        Harjinder Kumar
      </a>
    </div>
  </div>
</footer>

      </>

    </>
  );
}
