/* data.js: all your content. Edit the lists, save, refresh. Keep the commas and quotes. */

const PORTFOLIO = {

  /* Address that receives the contact form messages */
  email: "fidele.exe@gmail.com",

  /* Hero: words that slide in the role line */
  roles: [
    "WebApp Developer",
    "Agile Scrum Project Manager",
    "Database Builder and Designer",
    "Web Inspector"
  ],

  /* Social icons. icon: instagram, facebook, email, github, linkedin, x, whatsapp */
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/c.a.s___t.r.o/" },
    { name: "GitHub",    icon: "github",    url: "https://github.com/fid-ele" },
    { name: "Email",     icon: "email",     url: "mailto:fidele.exe@gmail.com" },
    { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/fidele-uwizeyimana-9456152ab/" },
  ],

  /* About counters */
  stats: [
    { value: 2, label: "Projects done" },
    { value: 6, label: "Services offered" },
    { value: 3, label: "Years coding" }
  ],

  /* Skill cards. level = 0 to 100 */
  skillGroups: [
    {
      title: "Web",
      items: [
        { name: "HTML, htmx & CSS",  level: 90 },
        { name: "React",  level: 60 },
        { name: "Responsive design", level: 85 },
        { name: "Django, DRF", level: 70 },
      
      ]
    },
    {
      title: "Programming",
      items: [
        { name: "Python",          level: 70 },
        { name: "C# / C++",         level: 65 },
        { name: "SQL & databases", level: 70 }
      ]
    }
  ],

  /* Pills under the skill cards */
  tags: ["GitHub", "CI/CD","Docker", "VS Code", "Git","supabase","Render","Figma","Office 356", "Teaching what I know", "Problem solving"],

  /* Projects. image, description and link are optional. Filter buttons come from the categories. */
  projects: [
    {
      title: "School website",
      category: "Web development",
      image: "images/school.png",
      description: "Official website for the school community developed back then in secondary school with my teamates.",
      link: "https://gsobindatwa.com/"
    },
    {
      title: "Mbwira",
      category: "Web development",
      image: "images/mbwira.png",
      description: "Mbwira is a multi-organization platform for reporting, investigating, resolving, and tracking security incidents and IT failures, with strict data privacy and a complete audit trail",
      link: "https://mbwira-1.onrender.com"
    }
  ]
};
