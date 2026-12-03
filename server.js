if (window.self !== window.top) {
  var arbitraryHtmlObj = {
    "hassane-ghanmi": `
		<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hassane Ghanmi — Senior Angular Engineer</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <style>
    :root {
      --bg: #0a0a0f;
      --surface: #12121a;
      --surface-light: #1a1a26;
      --text: #e8e8ef;
      --text-muted: #8888a0;
      --accent: #00d4ff;
      --accent-dim: #0099bb;
      --border: #252535;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.7;
      overflow-x: hidden;
    }

    nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(10, 10, 15, 0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      z-index: 100;
      padding: 1rem 2rem;
    }

    nav .container {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    nav .logo {
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--accent);
      letter-spacing: -0.5px;
    }

    nav ul {
      list-style: none;
      display: flex;
      gap: 2rem;
    }

    nav a {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s;
    }

    nav a:hover {
      color: var(--accent);
    }

    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 6rem 2rem 4rem;
      position: relative;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -20%;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero .container {
      max-width: 1100px;
      margin: 0 auto;
      width: 100%;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 4rem;
      align-items: center;
    }

    .hero-text h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      letter-spacing: -2px;
      line-height: 1.1;
      margin-bottom: 1rem;
    }

    .hero-text h1 span {
      color: var(--accent);
    }

    .hero-text .tagline {
      font-size: 1.2rem;
      color: var(--text-muted);
      margin-bottom: 2rem;
      max-width: 500px;
    }

    .hero-text .cta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.8rem 1.8rem;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s;
      cursor: pointer;
      border: none;
    }

    .btn-primary {
      background: var(--accent);
      color: #0a0a0f;
    }

    .btn-primary:hover {
      background: var(--accent-dim);
      transform: translateY(-2px);
    }

    .btn-outline {
      background: transparent;
      color: var(--text);
      border: 1px solid var(--border);
    }

    .btn-outline:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .hero-photo {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid var(--accent);
      box-shadow: 0 0 40px rgba(0, 212, 255, 0.2);
    }

    section {
      padding: 5rem 2rem;
    }

    section .container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .section-title {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: var(--accent);
      margin-bottom: 0.5rem;
      font-weight: 600;
    }

    .section-heading {
      font-size: 2rem;
      font-weight: 700;
      letter-spacing: -1px;
      margin-bottom: 2rem;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }

    .about-grid p {
      color: var(--text-muted);
      margin-bottom: 1rem;
    }

    .about-grid strong {
      color: var(--text);
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }

    .skill-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem;
      transition: all 0.3s;
    }

    .skill-card:hover {
      border-color: var(--accent);
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0, 212, 255, 0.08);
    }

    .skill-card h3 {
      font-size: 1rem;
      margin-bottom: 0.8rem;
      color: var(--accent);
    }

    .skill-card p {
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .project-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.8rem;
      transition: all 0.3s;
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .project-card:hover {
      border-color: var(--accent);
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0, 212, 255, 0.08);
    }

    .project-card h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .project-card h3 i {
      color: var(--accent);
      font-size: 1rem;
    }

    .project-card p {
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    .project-card .tech {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 1rem;
    }

    .tech-tag {
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      background: var(--surface-light);
      border-radius: 4px;
      color: var(--text-muted);
      border: 1px solid var(--border);
    }

    .contact-links {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .contact-links a {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.95rem;
      transition: color 0.3s;
    }

    .contact-links a:hover {
      color: var(--accent);
    }

    .contact-links a i {
      color: var(--accent);
    }

    footer {
      padding: 2rem;
      text-align: center;
      border-top: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    @media (max-width: 768px) {
      nav ul {
        display: none;
      }

      .hero .container {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-text .cta {
        justify-content: center;
      }

      .hero-photo {
        margin: 0 auto;
        width: 150px;
        height: 150px;
      }

      .about-grid {
        grid-template-columns: 1fr;
      }
    }

    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .fade-up {
      animation: fadeUp 0.8s ease forwards;
      opacity: 0;
    }

    .fade-up:nth-child(1) {
      animation-delay: 0.1s;
    }

    .fade-up:nth-child(2) {
      animation-delay: 0.2s;
    }

    .fade-up:nth-child(3) {
      animation-delay: 0.3s;
    }
  </style>
</head>

<body>

  <nav>
    <div class="container">
      <div class="logo">HG</div>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>
  </nav>

  <section class="hero" id="home">
    <div class="container">
      <div class="hero-text fade-up">
        <h1>Hi, I'm <span>Hassane Ghanmi</span></h1>
        <p class="tagline">
          Senior Frontend Engineer specializing in Angular, TypeScript, and modern frontend architecture.
          I build scalable, high-performance web applications — and I care about the craft.
        </p>
        <div class="cta">
          <a href="#projects" class="btn btn-primary">
            <i class="fas fa-rocket"></i> View Projects
          </a>
          <a href="#contact" class="btn btn-outline">
            <i class="fas fa-paper-plane"></i> Get in Touch
          </a>
        </div>
      </div>
      <div class="fade-up">
        <img src="https://i.ibb.co/G4KtN6t0/my-shared-img.png" alt="Hassane Ghanmi" class="hero-photo">
      </div>
    </div>
  </section>

  <section id="about">
    <div class="container">
      <div class="section-title">About</div>
      <h2 class="section-heading">A builder at heart</h2>
      <div class="about-grid">
        <div>
          <p>
            I'm a <strong>Senior Frontend Engineer</strong> with over 8 years of experience
            building complex web applications for banking, insurance, and industrial platforms.
          </p>
          <p>
            My core expertise is <strong>Angular</strong> — from architecture and state management
            to performance optimization and micro-frontends. I also have a strong foundation
            in vanilla JavaScript, HTML, and CSS/SCSS.
          </p>
        </div>
        <div>
          <p>
            I'm currently building <strong>MyFiddle</strong>, a live web development playground
            similar to CodePen, with Angular on the frontend and a Java Spring Boot backend.
          </p>
          <p>
            I'm based in <strong>Lisbon, Portugal</strong>, fluent in English and French,
            and available for remote or hybrid opportunities across Europe.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section id="skills" style="background: var(--surface);">
    <div class="container">
      <div class="section-title">Skills</div>
      <h2 class="section-heading">What I bring to the table</h2>
      <div class="skills-grid">
        <div class="skill-card">
          <h3><i class="fas fa-code"></i> Frontend</h3>
          <p>Angular, TypeScript, JavaScript, RxJS, NgRx, Signals, ReactJS, HTML, CSS, SCSS</p>
        </div>
        <div class="skill-card">
          <h3><i class="fas fa-sitemap"></i> Architecture</h3>
          <p>Micro-Frontends, Module Federation, Webpack, NPM, responsive design, UI/UX</p>
        </div>
        <div class="skill-card">
          <h3><i class="fas fa-server"></i> Backend</h3>
          <p>Java Spring Boot, Node.js, Express, PHP, REST APIs, PostgreSQL, MySQL, MongoDB</p>
        </div>
        <div class="skill-card">
          <h3><i class="fas fa-vial"></i> Testing & DevOps</h3>
          <p>Jest, Jasmine, Karma, Git, GitLab CI/CD, GitHub Actions, Jenkins, Argo CD</p>
        </div>
      </div>
    </div>
  </section>

  <section id="projects">
    <div class="container">
      <div class="section-title">Projects</div>
      <h2 class="section-heading">Things I've built</h2>
      <div class="projects-grid">
        <a href="https://ghanhass.github.io/myfiddle" target="_blank" rel="noopener" class="project-card">
          <h3><i class="fas fa-code"></i> MyFiddle</h3>
          <p>A live web development playground (similar to CodePen/JSFiddle). Publicly deployed and in active use.</p>
          <div class="tech">
            <span class="tech-tag">Angular</span>
            <span class="tech-tag">Signals</span>
            <span class="tech-tag">RxJS</span>
            <span class="tech-tag">NgRx</span>
            <span class="tech-tag">Spring Boot</span>
          </div>
        </a>
        <a href="https://ghanhass.github.io/simon-game" target="_blank" rel="noopener" class="project-card">
          <h3><i class="fas fa-gamepad"></i> Simon Game</h3>
          <p>A memory-enhancing browser game built with vanilla JavaScript.</p>
          <div class="tech">
            <span class="tech-tag">JavaScript</span>
            <span class="tech-tag">HTML</span>
            <span class="tech-tag">CSS</span>
          </div>
        </a>
        <a href="https://ghanhass.github.io/js_calc" target="_blank" rel="noopener" class="project-card">
          <h3><i class="fas fa-calculator"></i> Scientific Calculator</h3>
          <p>A scientific mathematics calculator built with vanilla JavaScript.</p>
          <div class="tech">
            <span class="tech-tag">JavaScript</span>
            <span class="tech-tag">HTML</span>
            <span class="tech-tag">CSS</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section id="contact" style="background: var(--surface);">
    <div class="container">
      <div class="section-title">Contact</div>
      <h2 class="section-heading">Let's build something together</h2>
      <p style="color: var(--text-muted); max-width: 500px;">
        I'm available for remote or hybrid opportunities across Europe.
        Whether you have a project in mind or just want to connect, feel free to reach out.
      </p>
      <div class="contact-links">
        <a href="mailto:ghanmi.hassen91@gmail.com">
          <i class="fas fa-envelope"></i> ghanmi.hassen91@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/hassan-ghanmi-039ba110a/" target="_blank" rel="noopener">
          <i class="fab fa-linkedin"></i> LinkedIn
        </a>
        <a href="https://github.com/ghanhass" target="_blank" rel="noopener">
          <i class="fab fa-github"></i> GitHub
        </a>
      </div>
    </div>
  </section>

  <footer>
    <p>© 2026 Hassane Ghanmi — Lisbon, Portugal</p>
  </footer>

  <script>
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-up');
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('section .container > *').forEach(el => {
      observer.observe(el);
    });
  </script>

</body>

</html>
		`
  }
  var isProdMode = location.origin === "https://hassoon-github.github.io" ? true : false;

  var fiddleOrigin = isProdMode ? "https://ghanhass.github.io" : "http://localhost:4200";
  var iframeEl = null;

  var currentFiddleTheme;
  var isConsoleOn;

  var fiddleThemeLight = {
    id: 'light-theme',
    data: {
      colors: {
        textColor: "#393939",
        tableBorderColor: "#ababab",
        textInputBorderColor: "#7f7f7f",
        fgColor: '#333333',
        bgColor: '#FFFFFF',
        selectionBgColor: '#d2d2d2',
        highlightBgColor: '#FFFFFF',
        ressourcesCurrentChoiceBgColor: '#79c5632b',
        modalBgColor: '#1e1e1e9c',
        consoleWarnGbColor: "#fef6d5"
      },
    },
  }

  var fiddleThemeDark = {
    id: 'dark-theme',
    data: {
      colors: {
        textColor: "#c5c5c5",
        tableBorderColor: "#8f8f8f",
        textInputBorderColor: "#808080",
        fgColor: '#d4d4d4',
        bgColor: '#1e1e1e',
        selectionBgColor: '#414141',
        highlightBgColor: '#1e1e1e',
        ressourcesCurrentChoiceBgColor: '#39ff002b',
        modalBgColor: '#1e1e1e9c',
        consoleWarnGbColor: "#fef6d5"
      },
    },
  }


  var moTargetNodeConsolePanelBody;
  const moConfig = { childList: true, subtree: true };
  const moCallback = (mutationList, observer) => {
    for (const mutation of mutationList) {
      console.log("mutation observer called !");
      moTargetNodeConsolePanelBody.lastElementChild.scrollIntoView();
    }
  }
  const loggerBodyObserver = new MutationObserver(moCallback);

  //call generateDocument() with empty code for the first time to initiate sub-iframe-ready message to parent on sub-iframe window load
  generateDocument({});

  function generateIframe() {
    if (iframeEl) {
      iframeEl.remove();
    }
    iframeEl = document.createElement("iframe");
    iframeEl.style.cssText = "height:100%; width:100%; border:none;";
    document.body.prepend(iframeEl);
  }

  /**
   * 
   * @param {string} htmlDocumentCode HTML code to render in the sub iframe
   */
  function writeInIframe(htmlDocumentCode) {
    generateIframe();

    var document = iframeEl.contentDocument || iframeEl.contentWindow.document;
    document.open();
    document.write(htmlDocumentCode);
    document.close();
  }

  /**
   * 
   * @param {{html: string,  css: string, js: string}} data Object containing HTML, CSS and JavaScript code for the usage to render the HTML
   */
  function generateDocument(data) {
    //console.log("generateFiddleCode data: ", data);
    let htmlCode = data.html || '';
    let cssCode = data.css || '';
    let jsCode = data.js || "";
    let currentTheme = data.currentTheme || fiddleThemeLight;

    let htmlDocumentCode = `
    			<!DOCTYPE html>
    			<html>
    			  <head>
    			    <meta charset="utf-8">
    			    <meta name="referrer" content="strict-origin-when-cross-origin">
              <script>
					  	window.onerror = function(e) {
					  		window.detectedError = e;
					  	};
					    </script>
						<script>

            var fiddleThemeLight = {
              id: 'light-theme',
              data: {
                colors: {
                  textColor: "#393939",
                  tableBorderColor: "#ababab",
                  textInputBorderColor: "#7f7f7f",
                  fgColor: '#333333',
                  bgColor: '#FFFFFF',
                  selectionBgColor: '#d2d2d2',
                  highlightBgColor: '#FFFFFF',
                  ressourcesCurrentChoiceBgColor: '#79c5632b',
                  modalBgColor: '#1e1e1e9c',
                  consoleWarnGbColor: "#fef6d5"
                },
              },
            }
            
            var fiddleThemeDark = {
              id: 'dark-theme',
              data: {
                colors: {
                  textColor: "#c5c5c5",
                  tableBorderColor: "#8f8f8f",
                  textInputBorderColor: "#808080",
                  fgColor: '#d4d4d4',
                  bgColor: '#1e1e1e',
                  selectionBgColor: '#414141',
                  highlightBgColor: '#1e1e1e',
                  ressourcesCurrentChoiceBgColor: '#39ff002b',
                  modalBgColor: '#1e1e1e9c',
                  consoleWarnGbColor: "#fef6d5"
                },
              },
            }

            function generateConsoleStyleSheet(currentTheme) {
              let urlBase = location.origin +"/myfiddlepreview/assets/";
              let cssText = \`
                #console-panel{
                  --textColor: \${currentTheme.data.colors.textColor};
                  --themeForeGround: \${currentTheme.data.colors.fgColor};
                  --themeBackground: \${currentTheme.data.colors.bgColor};
                  --themeSelectionBackground: \${currentTheme.data.colors.selectionBgColor};
                  --themeCursorForeground: \${currentTheme.data.colors.fgColor};
                  --eraseIcon: url("\${currentTheme.id.indexOf("dark-theme") > -1 ? urlBase + "erase_white.png" : urlBase + "erase.png"}");
                  --crossIcon: url("\${currentTheme.id.indexOf("dark-theme") > -1 ? urlBase + "cross_white.png" : urlBase + "cross.png"}");
                  --arrowRight: url("\${currentTheme.id.indexOf("dark-theme") > -1 ? urlBase + "arrow-right_white.png" : urlBase + "arrow-right.png"}");
                  --arrowDown: url("\${currentTheme.id.indexOf("dark-theme") > -1 ? urlBase + "arrow-down_white.png" : urlBase + "arrow-down.png"}");
                  --log-mode-info: \${currentTheme.data.colors.textColor};
                  --log-mode-warn-bg-color: \${currentTheme.data.colors.consoleWarnGbColor};
                  --log-mode-unhandled-bg-color: \${currentTheme.data.colors.bgColor};
                  --log-mode-warn-color: \${currentTheme.data.colors.textColor};
                  --dev-tools-console-message-color: \${currentTheme.data.colors.textColor};
                  --log-value-window-onerror-color: \${currentTheme.data.colors.textColor};
                  --log-value-string-color: \${currentTheme.data.colors.textColor};
                  --jsoneditor-button-bg-color: \${currentTheme.data.colors.selectionBgColor};
                  --jsoneditor-field-color: \${currentTheme.data.colors.textColor};
                  --jsoneditor-button-focus-bg-color: \${currentTheme.data.colors.ressourcesCurrentChoiceBgColor};
                }\`

              let shadowRoot = myfiddleConsoleEl.shadowRoot;

              var styleSheetCustomVarsEl = shadowRoot.querySelector("style#console-stylesheet-custom-vars");
              var styleSheetEl = shadowRoot.querySelector("style#console-stylesheet");

              if (styleSheetCustomVarsEl) {
                styleSheetCustomVarsEl.remove();
              }

              if (styleSheetEl) {
                styleSheetEl.remove();
              }

              styleSheetCustomVarsEl = document.createElement("style");
              styleSheetCustomVarsEl.id = "console-stylesheet-custom-vars";
              styleSheetCustomVarsEl.textContent = cssText;

              styleSheetEl = document.createElement("link");
              styleSheetEl.id = "console-stylesheet";
              styleSheetEl.rel = "stylesheet";
              styleSheetEl.href = "./console-panel.css";

              shadowRoot.append(styleSheetCustomVarsEl);
              shadowRoot.append(styleSheetEl);
            }

            var isProdMode = location.origin === "https://hassoon-github.github.io" ? true : false;
            var fiddleOrigin = isProdMode ? "https://ghanhass.github.io" : "http://localhost:4200";

            class  fiddleConsole extends HTMLElement{
	        	constructor (){
	        		super();

	        		this.attachShadow({mode: "open"});

	        	}
	        }
	        customElements.define("myfiddle-console", fiddleConsole);

	        var myfiddleConsoleEl = document.createElement("myfiddle-console");
          var consolePanelEl;
	        myfiddleConsoleEl.style.cssText = "all: initial !important";

						window.addEventListener("load", function () {
              document.body.appendChild(myfiddleConsoleEl);
							//console.log("load event inside the sub iframe!");
							//console.log("-----------------------------");
							window.parent.postMessage({type:"sub-iframe-loaded"}, location.origin);// notify parent iframe of load event

              consolePanel.enable();

		          consolePanelEl = myfiddleConsoleEl.shadowRoot.querySelector("#console-panel.console-panel");
		          consolePanelEl.style.display = "none";

              //console.log("sub iframe load");
		          //console.log("window.detectedError = ", window.detectedError);
    
              if(window.isConsoleOn /*|| window.detectedError*/){
		          	window.parent.postMessage("detected-error", fiddleOrigin);
		          	consolePanel.showConsolePanel();
		          	consolePanelEl.style.display = "";
		          }
    
		          if(window.detectedError){
		          	console.error(window.detectedError.toString());
		          }
						});

            window.addEventListener("message", function (event) {
              if (event.origin === location.origin && event.data === "change-console-theme-light") {
                //console.log("sub-iframe: change-console-theme-light message event received!");
                generateConsoleStyleSheet(fiddleThemeLight);
              }
              else if (event.origin === location.origin && event.data === "change-console-theme-dark"){
                //console.log("sub-iframe: change-console-theme-dark message event received!");
                generateConsoleStyleSheet(fiddleThemeDark);
              }
              else if (event.origin === location.origin && event.data == "console-show") {
                console.log("sub-iframe: console-show message event received!");
                consolePanel.showConsolePanel();
                consolePanelEl.style.display = "";
    
                myfiddleConsoleEl.shadowRoot.querySelector("#console-panel #console-input").focus();
              }

              else if (event.origin === location.origin && event.data == "console-hide") {
                console.log("sub-iframe: console-hide message event received!");
                consolePanelEl.style.display = "none";
                consolePanel.hideConsolePanel();
              }
              else if (event.origin === location.origin && event.data == "console-mobile-update") {
                console.log("sub-iframe: console-mobile-update message event received!");
                if (data.isFiddleMobileMode) {
                  consolePanelEl.style.height = "100%";
                }
                else {
                  consolePanelEl.style.height = "200px";
                }
              }
            });
						</script>
    			        
            <script src="./console-panel.js"></script>

    			    </head>
    			    <body> 
    			        ${htmlCode}
    			        <style>${cssCode}</style>
    			        <script>${jsCode}</script>
    			    </body>
    			</html>`;

    writeInIframe(htmlDocumentCode);

  }


  window.addEventListener("message", function (event) {

    if (event.origin === location.origin && event.data.type === "sub-iframe-loaded") {
      //console.log("iframe message event received: ", event);
      window.parent.postMessage({ type: "sub-iframe-loaded" }, fiddleOrigin);
      console.log("iframe: message event received : ", event);

      /*START setting up mutation observer logic*/
      moTargetNodeConsolePanelBody = iframeEl.contentWindow.document.querySelector("myfiddle-console").shadowRoot.querySelector(".dev-tools-console-body");
      loggerBodyObserver.observe(moTargetNodeConsolePanelBody, moConfig);
      /*END setting up mutation observer logic*/

      if (currentFiddleTheme && currentFiddleTheme.id == "dark-theme") {
        iframeEl.contentWindow.postMessage("change-console-theme-dark", location.origin);
      }
      else if (currentFiddleTheme && currentFiddleTheme.id == "light-theme") {
        iframeEl.contentWindow.postMessage("change-console-theme-light", location.origin);
      }

      if (isConsoleOn) {
        iframeEl.contentWindow.postMessage("console-show", location.origin);
      }
    }
    else if (event.origin === fiddleOrigin && event.data.type === "run") {
      //console.log("iframe RUN message even received: ", event);
      window.parent.postMessage({ type: "run-message-received" }, fiddleOrigin);
      var data = JSON.parse(event.data.data);
      console.log("run data = ", data);
      currentFiddleTheme = data.currentTheme;
      isConsoleOn = data.isConsoleOn;
      generateDocument(data);
    }
    else if (event.origin === fiddleOrigin && event.data.type === "print") {
      iframeEl.contentWindow.print();
    }
    else if (event.origin === fiddleOrigin && event.data.type === "run-arbitrary-html") {
      var keys = Object.keys(arbitraryHtmlObj)
      console.log('arbitraryHtmlObj = ', arbitraryHtmlObj);
      let arbitraryHtmlId = JSON.parse(event.data.data).arbitraryHtmlId;
      if (keys.includes(earbitraryHtmlId)) {
        generateDocument({ html: arbitraryHtmlObj[arbitraryHtmlId] })
      }
    }

    else if (event.origin === fiddleOrigin && event.data.type === "change-console-theme") {
      let themeObj = JSON.parse(event.data.data);
      if (themeObj.currentTheme.id == "dark-theme") {
        iframeEl.contentWindow.postMessage("change-console-theme-dark", location.origin);
      }
      else if (themeObj.currentTheme.id == "light-theme") {
        iframeEl.contentWindow.postMessage("change-console-theme-light", location.origin);
      }
    }
    else if (event.origin === fiddleOrigin && event.data.type == "console-show") {
      isConsoleOn = true;
      iframeEl.contentWindow.postMessage("console-show", location.origin);
    }
    else if (event.origin === fiddleOrigin && event.data.type == "console-hide") {
      isConsoleOn = false;
      iframeEl.contentWindow.postMessage("console-hide", location.origin);
    }
    else if (event.origin === fiddleOrigin && event.data.type == "console-mobile-update") {
      iframeEl.contentWindow.postMessage("console-mobile-update", location.origin);
    }
  });


  //console.log("inline script started");
} else {
  document.body.innerHTML = "<h1>Running this web page directly is forbidden, good day.</h1>"
}
