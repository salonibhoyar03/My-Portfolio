/* PERSONAL CUSTOMIZATION
   Update name and profile links below. Add a real email before using the contact form.
   Profile photo: update the image path in index.html.
   Resume: add the PDF at assets/Saloni-Resume.pdf and enable the download button in index.html.
   Project screenshots: add files in assets/images and update each project's image field below.
   Certificates: add verified certificate objects to the certificates array with image paths in assets/certificates.
*/
const portfolio = {
  email: "salonibhoyar3@gmail.com",
  linkedin: "", // Add the actual LinkedIn profile URL here.
  skills: [
    { title: "Programming", items: ["C", "C++", "Java", "Python"] },
    { title: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
    { title: "Database", items: ["SQL"] },
    { title: "Cloud & Tools", items: ["AWS", "Amazon EC2", "Amazon Linux", "Nginx", "Git", "GitHub"] },
    { title: "Core Computer Science", items: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Object-Oriented Programming"] }
  ],
  projects: [
    { title: "Indian Culture Website", description: "A website based on Indian culture, developed as a web programming project using HTML and CSS.", tech: ["HTML", "CSS"], symbol: "✺", github: "https://github.com/salonibhoyar03/webprogramming", demo: "" },

  ],
  certificates: [
    { category: "C++", title: "Programming with C++", issuer: "Simplilearn", date: "Mar 2025", file: "assets/certificates/Coursera 3IWH5J4I2YMF.pdf", verify: "https://coursera.org/verify/3IWH5J4I2YMF" },
    { category: "Front-End", title: "Introduction to Front-End Development", issuer: "Meta", date: "Mar 2025", file: "assets/certificates/Coursera ECE8G84014T2.pdf", verify: "https://coursera.org/verify/ECE8G84014T2" },
    { category: "Front-End", title: "Developing Front-End Apps with React", issuer: "IBM", date: "Oct 2026", file: "assets/certificates/Coursera VZRNJ982LYY3.pdf", verify: "https://coursera.org/verify/VZRNJ982LYY3" },
    { category: "Operating Systems", title: "Intro to Operating Systems 4: Persistence", issuer: "Codio", date: "Aug 2025", file: "assets/certificates/Coursera E4D5NE1Y5TUX.pdf", verify: "https://coursera.org/verify/E4D5NE1Y5TUX" },
    { category: "Operating Systems", title: "Intro to Operating Systems 3: Concurrency", issuer: "Codio", date: "Aug 2025", file: "assets/certificates/Coursera Q14KFTZTFGQD.pdf", verify: "https://coursera.org/verify/Q14KFTZTFGQD" },
    { category: "Operating Systems", title: "Intro to Operating Systems 2: Memory Management", issuer: "Codio", date: "Aug 2025", file: "assets/certificates/Coursera 7LM55KA1I94Y.pdf", verify: "https://coursera.org/verify/7LM55KA1I94Y" },
    { category: "Operating Systems", title: "Intro to Operating Systems 1: Virtualization", issuer: "Codio", date: "Jul 2025", file: "assets/certificates/Coursera SPHTHXHICSQ6.pdf", verify: "https://coursera.org/verify/SPHTHXHICSQ6" },
    { category: "Web Framework", title: "Full-stack Development with Django: Managing Migrations", issuer: "Coursera Project", date: "Mar 2026", file: "assets/certificates/Coursera BIA3CBJYQ3QL.pdf", verify: "https://coursera.org/verify/BIA3CBJYQ3QL" },
    { category: "Web Framework", title: "Django Web Framework", issuer: "Meta", date: "Mar 2026", file: "assets/certificates/Coursera 4MWY3MJO403M.pdf", verify: "https://coursera.org/verify/4MWY3MJO403M" },
    { category: "Cybersecurity", title: "Accelerate Your Job Search with AI", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera 3MSAEH9VRWLC.pdf", verify: "https://coursera.org/verify/3MSAEH9VRWLC" },
    { category: "Cybersecurity", title: "Put It to Work: Prepare for Cybersecurity Jobs", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera G0PCJLD4W3HW.pdf", verify: "https://coursera.org/verify/G0PCJLD4W3HW" },
    { category: "Cybersecurity", title: "Automate Cybersecurity Tasks with Python", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera UBGEJECVXE8W.pdf", verify: "https://coursera.org/verify/UBGEJECVXE8W" },
    { category: "Cybersecurity", title: "Sound the Alarm: Detection and Response", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera NASV7KPL6I25.pdf", verify: "https://coursera.org/verify/NASV7KPL6I25" },
    { category: "Cybersecurity", title: "Assets, Threats, and Vulnerabilities", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera O5NPC1PUTAH4.pdf", verify: "https://coursera.org/verify/O5NPC1PUTAH4" },
    { category: "Cybersecurity", title: "Tools of the Trade: Linux and SQL", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera PTVEDAM7AMRW.pdf", verify: "https://coursera.org/verify/PTVEDAM7AMRW" },
    { category: "Cybersecurity", title: "Connect and Protect: Networks and Network Security", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera LP6KXQARH011.pdf", verify: "https://coursera.org/verify/LP6KXQARH011" },
    { category: "Cybersecurity", title: "Play It Safe: Manage Security Risks", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera GIEFB5N8F9X1.pdf", verify: "https://coursera.org/verify/GIEFB5N8F9X1" },
    { category: "Cybersecurity", title: "Foundations of Cybersecurity", issuer: "Google", date: "Apr 2026", file: "assets/certificates/Coursera VIS4ZEAL3GD2.pdf", verify: "https://coursera.org/verify/VIS4ZEAL3GD2" },
    { category: "Database", title: "Database Management Essentials", issuer: "University of Colorado", date: "Apr 2026 · Honors", file: "assets/certificates/Coursera YVEFFYKAZVOA.pdf", verify: "https://coursera.org/verify/YVEFFYKAZVOA" },
    { category: "Angular", title: "Angular State Management and Testing", issuer: "Edureka", date: "Nov 2026", file: "assets/certificates/Coursera 20BRM1VOEM8E.pdf", verify: "https://coursera.org/verify/20BRM1VOEM8E" },
    { category: "Angular", title: "Angular Forms and REST API Integration", issuer: "Edureka", date: "Oct 2026", file: "assets/certificates/Coursera 2HT1IQC6VL22.pdf", verify: "https://coursera.org/verify/2HT1IQC6VL22" },
    { category: "Angular", title: "Introduction to Angular", issuer: "Edureka", date: "Sep 2026", file: "assets/certificates/Coursera QNC2IQ4TXANV.pdf", verify: "https://coursera.org/verify/QNC2IQ4TXANV" }
  ]
};

const skillsGrid = document.getElementById("skillsGrid");
portfolio.skills.forEach(group => {
  const card = document.createElement("article"); card.className = "skill-card reveal";
  card.innerHTML = `<h3>${group.title}</h3><div class="tag-list">${group.items.map(item => `<span class="tag">${item}</span>`).join("")}</div>`;
  skillsGrid.append(card);
});

const projectsGrid = document.getElementById("projectsGrid");
portfolio.projects.forEach(project => {
  const card = document.createElement("article"); card.className = "project-card glass-card reveal";
  const links = [project.github ? `<a href="${project.github}" target="_blank" rel="noreferrer">GitHub ↗</a>` : "", project.demo ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""].filter(Boolean).join("");
  card.innerHTML = `<div class="project-art"><span class="project-symbol">${project.symbol}</span></div><div class="project-body"><h3>${project.title}</h3><p>${project.description}</p><div class="tag-list">${project.tech.map(t => `<span class="tag">${t}</span>`).join("")}</div><div class="project-links">${links || '<span class="muted" style="font-size:10px">Repository not provided</span>'}</div></div>`;
  projectsGrid.append(card);
});

const certificateArea = document.getElementById("certificateArea");
const modal = document.getElementById("certificateModal");
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  }
}), { threshold: 0.12 });
function observeReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}
if (!portfolio.certificates.length) {
  certificateArea.innerHTML = `<div class="empty-cert reveal"><div class="cert-icon">✧</div><h3>Certificates will appear here</h3><p>No certificate details have been provided yet. Verified certificates can be added in the certificates array inside <code>script.js</code>.</p></div>`;
} else {
  const categories = ["All", ...new Set(portfolio.certificates.map(cert => cert.category))];
  const tabs = document.createElement("div"); tabs.className = "certificate-tabs";
  categories.forEach(category => {
    const tab = document.createElement("button");
    tab.type = "button"; tab.className = `certificate-tab${category === "All" ? " active" : ""}`; tab.textContent = category;
    tab.addEventListener("click", () => {
      tabs.querySelectorAll(".certificate-tab").forEach(button => button.classList.remove("active"));
      tab.classList.add("active"); renderCertificates(category);
    });
    tabs.append(tab);
  });
  certificateArea.append(tabs);
  const grid = document.createElement("div"); grid.className = "certificate-grid"; certificateArea.append(grid);

  function renderCertificates(category) {
    grid.innerHTML = "";
    const visible = category === "All" ? portfolio.certificates : portfolio.certificates.filter(cert => cert.category === category);
    visible.forEach(cert => {
      const card = document.createElement("button"); card.type = "button"; card.className = "certificate-card glass-card reveal";
      card.innerHTML = `<div class="certificate-preview"><span class="certificate-seal">✓</span><span class="certificate-corner">${cert.category}</span><div class="certificate-document"><span>COURSE CERTIFICATE</span><strong>${cert.title}</strong><small>${cert.issuer}</small></div></div><div class="certificate-info"><h3>${cert.title}</h3><p>${cert.issuer || ""}${cert.date ? ` · ${cert.date}` : ""}</p><span class="certificate-open">View certificate ↗</span></div>`;
      card.addEventListener("click", () => {
        document.getElementById("modalPdf").src = cert.file;
        document.getElementById("modalCaption").textContent = `${cert.title} — ${cert.issuer}`;
        const verify = document.getElementById("modalVerify"); verify.href = cert.verify;
        modal.classList.add("open"); document.body.classList.add("modal-open");
      });
      grid.append(card);
    });
    observeReveals();
  }
  renderCertificates("All");
}

// Navigation and mobile menu
const menuToggle = document.getElementById("menuToggle"), nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(open)); menuToggle.textContent = open ? "×" : "☰"; });
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.textContent = "☰"; }));

// Scroll reveal, active navigation, progress bar and back-to-top
observeReveals();
const sections = [...document.querySelectorAll("main section[id]")], navLinks = [...nav.querySelectorAll("a")], backTop = document.getElementById("backTop");
let ticking = false;
function updateScroll() { const max = document.documentElement.scrollHeight - innerHeight; document.getElementById("progress").style.width = `${max > 0 ? scrollY / max * 100 : 0}%`; backTop.classList.toggle("show", scrollY > 500); let current = "home"; sections.forEach(s => { if (scrollY >= s.offsetTop - 160) current = s.id; }); navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`)); ticking = false; }
addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } }, { passive: true }); updateScroll();
backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Certificate modal controls
function closeModal() { modal.classList.remove("open"); document.body.classList.remove("modal-open"); document.getElementById("modalPdf").src = ""; }
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Contact form: validate and open the visitor's email app only when a real address is configured.
const contactForm = document.getElementById("contactForm"), formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(contactForm), name = String(data.get("name")).trim(), email = String(data.get("email")).trim(), subject = String(data.get("subject")).trim(), message = String(data.get("message")).trim();
  if (!name || !email || !subject || !message) { formStatus.textContent = "Please complete all fields."; formStatus.style.color = "#ff8997"; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formStatus.textContent = "Please enter a valid email address."; formStatus.style.color = "#ff8997"; return; }
  if (!portfolio.email) { formStatus.textContent = "Your details are valid. The form is not connected yet—add a real email address in script.js to enable the email-app handoff."; formStatus.style.color = "#ffbd86"; return; }
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolio.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(gmailUrl, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Gmail Compose opened with your message prepared. Review and send it there."; formStatus.style.color = "#91d6a5";
});

// Fill editable social profile link only if the actual URL has been supplied.
document.querySelectorAll('[data-placeholder-link="linkedin"]').forEach(link => {
  if (portfolio.linkedin) { link.href = portfolio.linkedin; link.target = "_blank"; link.rel = "noreferrer"; link.textContent = "LinkedIn ↗"; }
  else link.addEventListener("click", event => { event.preventDefault(); alert("Add the actual LinkedIn profile URL in script.js first."); });
});
document.getElementById("year").textContent = new Date().getFullYear();
