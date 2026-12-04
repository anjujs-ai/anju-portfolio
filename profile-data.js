/**
 * Central content configuration for Anju J S's personal portfolio.
 *
 * Verified details from your profile are pre-filled below.
 * Sample/unverified role and institution details are excluded.
 *
 * Replace any "[Add ...]" placeholder strings with your real details.
 */
window.PORTFOLIO_DATA = {
  draftNotice: {
    enabled: true,
    message:
      "Draft profile: Name, skills, languages, and interests are filled. Replace the [Add ...] placeholders for role, projects, education, and contact in profile-data.js."
  },

  identity: {
    name: "Anju J S",
    monogram: "AJS",
    eyebrow: "AI · Machine Learning · Programming · Research",
    headline: "Building thoughtful foundations in Machine Learning, Artificial Intelligence, and Research.",
    positioning:
      "[Add your role or professional direction — e.g., Graduate Researcher / ML & AI Enthusiast / Software Developer — in profile-data.js]",
    location: "", // Optional: e.g., "Kerala, India"
    availability: "Open to opportunities & collaborations",
    avatarUrl: "", // Optional: e.g., "assets/portrait.jpg"
    avatarAlt: "Portrait of Anju J S",
    introduction:
      "[Add a 2–4 sentence introduction in your own voice: what you are studying or exploring in Machine Learning and Artificial Intelligence, how you approach problem-solving and teaching, and what kind of work or collaboration you are looking for.]",
    workingStyle:
      "Structured inquiry, clear technical communication, and hands-on experimentation.",
    currentlyExploring:
      "Applied Machine Learning workflows, Artificial Intelligence foundations, and technical research.",
    languages: ["Malayalam", "English", "Hindi"],
    interests: [
      { label: "Reading", icon: "book" },
      { label: "Travelling", icon: "compass" },
      { label: "Listening to music", icon: "music" },
      { label: "Learning new technologies", icon: "sparkles" }
    ]
  },

  /**
   * Grouped by capability (no arbitrary skill percentages).
   */
  skillGroups: [
    {
      group: "Technical & Computational",
      description: "Core technical domains from your profile.",
      items: [
        {
          name: "Machine Learning",
          detail: "Model training, evaluation workflows, and applied pattern recognition."
        },
        {
          name: "Artificial Intelligence",
          detail: "Intelligent systems concepts, problem formulation, and emerging AI methods."
        },
        {
          name: "Programming",
          detail: "Algorithmic thinking, clean implementation, and software fundamentals."
        }
      ]
    },
    {
      group: "Research & Knowledge Sharing",
      description: "Inquiry, synthesis, and communication strengths.",
      items: [
        {
          name: "Research",
          detail: "Structured investigation, literature review, and clear technical documentation."
        },
        {
          name: "Teaching",
          detail: "Breaking down complex technical concepts for learners and collaborators."
        }
      ]
    }
  ],

  /**
   * 2–4 selected projects. Each should explain Problem, Approach, Contribution, and Outcome.
   * Replace these placeholder entries with your real work and links.
   */
  projects: [
    {
      index: "01",
      title: "[Project 1 Title — Add in profile-data.js]",
      domain: "Machine Learning",
      isPlaceholder: true,
      problem: "[What real problem or research question did this project address?]",
      approach: "[What methods, models, or architecture did you choose and why?]",
      contribution: "[What did you personally build, test, or analyze?]",
      outcome: "[Describe the qualitative result or what you learned — avoid invented metrics.]",
      stack: ["[Stack 1]", "[Stack 2]", "[Stack 3]"],
      repoUrl: "",
      demoUrl: ""
    },
    {
      index: "02",
      title: "[Project 2 Title — Add in profile-data.js]",
      domain: "Artificial Intelligence",
      isPlaceholder: true,
      problem: "[What problem or workflow needed improvement?]",
      approach: "[How did you structure the AI or software solution?]",
      contribution: "[Which components or experiments were your direct responsibility?]",
      outcome: "[Share the key takeaway, deliverable, or next iteration.]",
      stack: ["[Stack 1]", "[Stack 2]"],
      repoUrl: "",
      demoUrl: ""
    },
    {
      index: "03",
      title: "[Project 3 Title — Add in profile-data.js]",
      domain: "Programming / Research",
      isPlaceholder: true,
      problem: "[Outline the study, tool, or teaching resource topic.]",
      approach: "[Explain your methodology or technical implementation.]",
      contribution: "[Detail your individual work and decisions.]",
      outcome: "[Note what was produced or demonstrated.]",
      stack: ["[Stack 1]", "[Stack 2]"],
      repoUrl: "",
      demoUrl: ""
    }
  ],

  /**
   * Education & Experience timelines.
   * Update institutions, years, and experience details with verified facts.
   */
  education: [
    {
      qualification: "Postgraduate Degree",
      institution: "[Add Institution]",
      year: "[Year]",
      notes: "[Add degree name, specialization, or thesis focus]"
    },
    {
      qualification: "Undergraduate Degree",
      institution: "[Add Institution]",
      year: "[Year]",
      notes: "[Add degree name and key coursework]"
    },
    {
      qualification: "Higher Secondary",
      institution: "[Add School / Board]",
      year: "[Year]",
      notes: "[Optional academic highlight]"
    },
    {
      qualification: "SSLC",
      institution: "[Add School / Board]",
      year: "[Year]",
      notes: "[Optional schooling milestone]"
    }
  ],

  experience: [
    {
      role: "[Add Experience or 'No formal experience yet']",
      organization: "[Organization / Lab / Initiative]",
      period: "[Start – End]",
      notes:
        "[Describe internships, academic projects, research assistance, or mentoring here.]"
    }
  ],

  contact: {
    email: "", // e.g., "yourname@domain.com"
    emailPlaceholder: "[Add your email in profile-data.js]",
    note: "Prefer direct email or professional profiles. Add your real email and links in profile-data.js.",
    links: [
      { label: "GitHub", url: "", placeholder: "[Add GitHub URL]" },
      { label: "LinkedIn", url: "", placeholder: "[Add LinkedIn URL]" },
      { label: "Google Scholar / ORCID", url: "", placeholder: "[Add Research Profile (optional)]" }
    ]
  }
};
