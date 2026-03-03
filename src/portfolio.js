/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Asma (Benny) Sormeily",
  title: "Hi, I’m Asma (Benny).",
  subTitle:
    "Senior Full-Stack Engineer (7+ years) building scalable backend systems and polished web/mobile features in data-heavy products. I work a lot with event-driven/serverless AWS, TypeScript/JavaScript, React/Vue/React Native, and data pipelines—always focusing on measurable impact and reliable releases.",
  resumeLink: "", // add your PDF link if you have one
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/asormeil",
  linkedin: "https://www.linkedin.com/in/asmasormeili/",
  gmail: "asma.sormeily@unb.ca",
  //changed from gitlab to dev community
  devcommunity: "https://dev.to/asormeil",
  facebook:
    "https://www.facebook.com/profile.php?id=100071004911037&mibextid=9R9pXO",
  medium: "https://medium.com/@asormeil",
  stackoverflow: "https://stackoverflow.com/users/17996265/asormeil",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  // title: "Specialties & Skills",
  // subTitle: "Blending Technical Expertise with Innovative Approaches",
  // skills: [
  //   emoji(
  //     "💻 Proficient and certified in advanced frameworks like React, Node.js, Angular, and Typescript."
  //   ),
  //   emoji(
  //     "🌐 Adept in crafting web services, utilizing contemporary design patterns, and optimizing data retrieval processes for enhanced performance."
  //   ),
  //   emoji(
  //     "🔗 Dedicated to Agile methodologies, fostering collaborative and cross-functional team dynamics for efficient project execution."
  //   ),
  //   emoji(
  //     "🔒 Extensive understanding of security best practices in API development, including OAuth, JWT, and advanced validation techniques."
  //   ),
  //   emoji(
  //     "✨ Committed to adhering to Software Development Life Cycle (SDLC) principles, maintaining clean code standards, and focusing on user experience optimization."
  //   ),
  //   emoji(
  //     "📊 Demonstrated expertise in data modeling using SQL/noSQL databases and proficient in data analysis using Python."
  //   ),
  //   emoji(
  //     "🤖 Well-versed in Generative Pre-trained Transformers (GPT), Large Language Models (LLMs), and prompt engineering, with practical project experience."
  //   )
  // ],
  title: "Specialties & Skills",
  subTitle: "Backend scale + product features, with strong ownership",
  skills: [
    emoji("⚡ Event-driven & serverless systems on AWS (Lambda, EventBridge, S3, SQS, RDS, DynamoDB)."),
    emoji("🧩 Full-stack delivery with TypeScript/JavaScript: React, Vue, React Native, Node.js/Express."),
    emoji("📦 Data ingestion & ETL pipelines (multi-tenant), schema mapping, large spreadsheet imports."),
    emoji("🔍 Reliability & quality: observability (CloudWatch, BugSnag), CI/CD (GitHub Actions, Fastlane, Firebase), unit testing."),
    emoji("🤝 Strong cross-team collaboration (product/design/data), docs, code reviews, mentoring.")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "postgresql",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "machine learning",
      fontAwesomeClassname: "fas fa-robot"
    },
    {
      skillName: "mongodb",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-square"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "material-ui",
      fontAwesomeClassname: "fas fa-layer-group"
    },
    {
      skillName: "graphql",
      fontAwesomeClassname: "fas fa-project-diagram"
    },

    {
      skillName: "expressjs",
      fontAwesomeClassname: "fas fa-server"
    },

    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "csharp",
      fontAwesomeClassname: "fab fa-cuttlefish"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  subTitle: "MSc in Computer Science, Bachelor's in Software Engineering",
  schools: [
    {
      schoolName: "University of New Brunswick",
      logo: require("./assets/images/unb.logo.png"),
      subHeader: "Master of Science in Computer Science",
      duration: "September 2021 - October 2023",
      desc: "Fully funded research-based Master's program specialized in Cybersecurity",
      descBullets: [
        "Submitted two research papers in IEEE journals and conferences on Early Fake News Detection on Social Media.",
        "Top grades in key courses including Natural Language Processing, Database Security, and Information Assurance."
      ]
    },
    {
      schoolName: "Lorestan University",
      logo: require("./assets/images/lorestan.logo.jpeg"),
      subHeader: "Bachelor of Software Engineering",
      duration: "March 2012 - June 2016",
      desc: "Ranking in the top 10% of my program.",
      descBullets: [
        "Achieved perfect scores in key courses including Data Structure, Advanced Programming, and Software Engineering I.",
        "Engaged in hands-on projects as a freelancer, developing practical solutions using C# and SQL."
      ]
    }
  ]
};

// const techStack = {
//   viewSkillBars: false, //Set it to true to show Proficiency Section
//   experience: [
//     {
//       Stack: "React/Node/Express/MongoDB", //Insert stack or technology you have experience in
//       progressPercentage: "90%" //Insert relative proficiency in percentage
//     },
//     {
//       Stack: "Angular/Node/Express/PostgreSQL",
//       progressPercentage: "80%"
//     },
//     {
//       Stack: "Data Analysis/ML/DL/Python",
//       progressPercentage: "75%"
//     },
//     {
//       Stack: "C#/ASP.NET/SQL",
//       progressPercentage: "65%"
//     }
//   ],
//   displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
// };
const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "TypeScript/JavaScript", progressPercentage: "90%" },
    { Stack: "React / Vue / React Native / Angular", progressPercentage: "85%" },
    { Stack: "Node.js / Express / REST APIs / ETL", progressPercentage: "85%" },
    { Stack: "AWS Serverless (Lambda/EventBridge/S3/SQS/RDS)", progressPercentage: "80%" },
    { Stack: "SQL (Postgres/MySQL) + Snowflake", progressPercentage: "75%" }
  ],
  displayCodersrank: true
};
// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Engineer",
      company: "Vermont Information Processing",
      companylogo: require("./assets/images/vip.logo.png"),
      date: "Jan 2024 – Present",
      desc: "Building event-driven data ingestion systems and improving onboarding + mobile reliability.",
      // descBullets: [
      //   "Built an event-driven backend (AWS Lambda, EventBridge, S3, RDS) for multi-tenant data ingestion, reducing manual processing by 70%+.",
      //   "Designed a full-stack onboarding platform (Vue.js + Node.js) for schema mapping and large-scale imports to speed up time-to-value.",
      //   "Improved release reliability with CI/CD (GitHub Actions, Fastlane, Firebase) and production monitoring (BugSnag, CloudWatch)."
      // ]
    },
    {
      role: "Researcher and Developer",
      company: "Canadian Institute for Cybersecurity",
      companylogo: require("./assets/images/cic.logo.jpeg"),
      date: "Sep 2021 – Dec 2023",
      desc: "Built interactive research tooling and ML pipelines for fake news detection.",
      // descBullets: [
      //   "Built a real-time Twitter analysis interface (Angular + Flask) for interactive exploration and visualization.",
      //   "Trained an NLP model (PyTorch) for fake news detection and built evaluation + preprocessing workflows."
      // ]
    },
    {
      role: "Software Engineer",
      company: "Nira Software",
      companylogo: require("./assets/images/nira.logo.jpeg"),
      date: "Nov 2017 – Aug 2021",
      desc: "Shipped end-to-end features for an airline booking/operations platform across frontend, backend, and database layers.",
      // descBullets: [
      //   "Delivered product features using React + Node.js + PostgreSQL to improve workflows and UX.",
      //   "Built and integrated secure REST APIs and state management (Redux) for real-time schedules and reporting.",
      //   "Handled complex production issues across services and databases; mentored junior devs via reviews."
      // ]
    },
    {
      role: "Software Engineer",
      company: "KARA2000",
      companylogo: require("./assets/images/kara2000_logo.jpeg"),
      date: "Jul 2016 – Dec 2017",
      desc: "Built mobile + SaaS apps for time attendance systems used at scale.",
      // descBullets: [
      //   "Developed React Native + React apps and supported operational workflows.",
      //   "Built REST APIs with C# and improved DB performance with SQL optimization."
      // ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Saayahealth",
      projectDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://saayahealth.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Nextu",
      projectDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://nextu.se/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle: "Achievements and Certifications",

  achievementsCards: [
       {
      title: "Docker Training Course for the Absolute Beginner",
      subtitle: "KodeKloud, 2025",
      image: require("./assets/images/docker.png"), // add a simple image or reuse something you have
      imageAlt: "Docker",
      footerLink: [
          {
          name: "Certification Link",
          url: "https://learn.kodekloud.com/certificate/7eeedebf-33fb-460c-a335-4695e83b86b2"
        },
      ]
    },
    {
      title: "Javascript Essential Training",
      subtitle: "December 23, 2023",
      image: require("./assets/images/javascript_certificate.png"),
      imageAlt: "Certificate",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.linkedin.com/learning/certificates/5e9e84cb00e0c3d2a5002844e3c0a5723860f64c57c54074bfc03f8f65808c0c?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B9DaCB3NcRV64bqv5NpTNYw%3D%3D"
        },
        {
          name: "Javascript",
          url: ""
        },
        {
          name: "7 code challenges by CoderPad",
          url: "https://www.linkedin.com/company/coderpad/?trk=cc_learning"
        }
      ]
    },
    {
      title: "Learning GraphQL",
      subtitle: "December 12, 2023",
      image: require("./assets/images/graphql_certificate.png"),
      imageAlt: "GraphQL Certificate",
      footerLink: [
        {
          name: "Certificate Link",
          url: "https://www.linkedin.com/learning/certificates/9f4defbca4311f0c5d7bfc7fc51bb7da45b7356df1c4926cbb5b43b4f08977db"
        },
        {
          name: "Apollo Server",
          url: ""
        },
        {
          name: "Certifying Organizations: Linkedin",
          url: ""
        }
      ]
    },

    {
      title: "React.js Essential Training",
      subtitle: "December 7, 2023",
      image: require("./assets/images/react_certificate.png"),
      imageAlt: "Certification of React.js",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.linkedin.com/learning/certificates/0d88f24f2b85ad57c6c6a80c9d6be7fc6ef548fc8cd42f572f46bc1e09c02913"
        },
        {
          name: "React.js",
          url: ""
        },
        {
          name: "Hooks",
          url: ""
        },
        {
          name: "State Management",
          url: ""
        }
      ]
    },
    // {
    //   title: "Git Essential Training",
    //   subtitle: "Completion date, November 10, 2023",
    //   image: require("./assets/images/git_certificate.png"),
    //   imageAlt: "Certification of React.js",
    //   footerLink: [
    //     {
    //       name: "Certification Link",
    //       url: "https://www.linkedin.com/learning/certificates/5a28d5dc38e05a1a35434b5817dd25769d9dd14aa99ac9a1f4cdbef775aeaba6?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BU3UcurtCTay70XPHk5I6%2Fw%3D%3D"
    //     },
    //     {
    //       name: "Git",
    //       url: ""
    //     },
    //     {
    //       name: "Github",
    //       url: ""
    //     }
    //   ]
    // },
    {
      title: "Javascript AI App with React and Open AI",
      subtitle: "November 15, 2023",
      image: require("./assets/images/openai_javascript.png"),
      imageAlt: "Certification of React.js",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.linkedin.com/learning/certificates/d047602157fb4aca16df0f69251cb9175f03c42f6a88728c854fbe3e54503621"
        },
        {
          name: "React.js",
          url: ""
        },
        {
          name: "Custom Hooks",
          url: ""
        },
        {
          name: "GPT",
          url: ""
        }
      ]
    },
    {
      title: "Amazon Web Services",
      subtitle: "November 22, 2023",
      image: require("./assets/images/aws_certificate.png"),
      imageAlt: "Certification of AWS",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.linkedin.com/learning/certificates/b8bfedbffa81176d8d160c409494172f8697070a4d31f10af95ab6c13beaf876?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3B788EITrZTgCnXDLOfNQpkw%3D%3D"
        },
        {
          name: "AWS",
          url: ""
        },
        {
          name: "SQS",
          url: ""
        },
        {
          name: "S3",
          url: ""
        }
      ]
    },
    {
      title: "Developing Cloud Apps with Node.js and React",
      subtitle: "July 12, 2023",
      image: require("./assets/images/node_react_certificate.png"),
      imageAlt: "Certification of Nodejs",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/2CMULGDTJX8S?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"
        },
        {
          name: "Cloud",
          url: ""
        },
        {
          name: "React.js",
          url: ""
        },
        {
          name: "Node.js",
          url: ""
        },
        {
          name: "Express",
          url: ""
        }
      ]
    },
    // {
    //   title: "Developing Back-End Apps with Node.js and Express",
    //   subtitle: "June 20, 2023",
    //   image: require("./assets/images/backend_nodejs_express.png"),
    //   imageAlt: "Certification of Nodejs/Express",
    //   footerLink: [
    //     {
    //       name: "Certification Link",
    //       url: "https://www.coursera.org/account/accomplishments/verify/JV9YN2SA7FQB?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"
    //     },
    //     {
    //       name: "Express",
    //       url: ""
    //     },
    //     {
    //       name: "Server-side Javascript",
    //       url: ""
    //     },
    //     {
    //       name: "backend development",
    //       url: ""
    //     }
    //   ]
    // },
    {
      title: "Node and Express Essentials Badge",
      subtitle: "December 7, 2023",
      image: require("./assets/images/ibm_badge.png"),
      imageAlt: "Certification of Node and Express",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.credly.com/badges/d297e8a6-9fdb-4e21-8c42-0b2a9bb59f8a/linked_in_profile"
        },
        {
          name: "RESTful API",
          url: ""
        },
        {
          name: "Middleware",
          url: ""
        },
        {
          name: "Authentication",
          url: ""
        }
      ]
    },
    // {
    //   title: "Django Application Development with SQL and Databases",
    //   subtitle: "July 5, 2023",
    //   image: require("./assets/images/django_sql_certificate.png"),
    //   imageAlt: "Certification of Django and SQL",
    //   footerLink: [
    //     {
    //       name: "Certification Link",
    //       url: "https://www.coursera.org/account/accomplishments/verify/BJA6RV5UDA57?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course"
    //     },
    //     {
    //       name: "Relational Database (RDBMS)",
    //       url: ""
    //     },
    //     {
    //       name: "Object Relational Mapping (ORM)",
    //       url: ""
    //     },
    //     {
    //       name: "Django (Web Framework)",
    //       url: ""
    //     }
    //   ]
    // },
    {
      title: "Introduction to Cloud Computing",
      subtitle: "June 6, 2023",
      image: require("./assets/images/could_computing_certificate.png"),
      imageAlt: "Certification of Node and Express",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/HP3HA2EQFMUK"
        },
        {
          name: "Cloud Computing",
          url: ""
        },
        {
          name: "Devops",
          url: ""
        },
        {
          name: "Iaas PaaS Saas",
          url: ""
        }
      ]
    },
    {
      title: "Database Design and Basic SQL in PostgreSQL",
      subtitle: "June 1, 2023",
      image: require("./assets/images/postregsql_certificate.png"),
      imageAlt: "Certification of Node and Express",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/FRT8WLLKJ6SW?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"
        },
        {
          name: "Database (DB) Design",
          url: ""
        },
        {
          name: "Database (DBSM)",
          url: ""
        },
        {
          name: "SQL",
          url: ""
        }
      ]
    },
    // {
    //   title: "C# for .NET Developers",
    //   subtitle: "September 4, 2023",
    //   image: require("./assets/images/csharp_certificate.png"),
    //   imageAlt: "Certification of C#",
    //   footerLink: [
    //     {
    //       name: "Certification Link",
    //       url: "https://www.credly.com/badges/d297e8a6-9fdb-4e21-8c42-0b2a9bb59f8a/linked_in_profile"
    //     },
    //     {
    //       name: "Exception Handling Techniques",
    //       url: ""
    //     },
    //     {
    //       name: "Object-Oriented Programming (OOP)",
    //       url: ""
    //     },
    //     {
    //       name: "C# programming",
    //       url: ""
    //     }
    //   ]
    // },
    {
      title: "Improving Deep Neural Networks",
      subtitle: "December 31, 2021",
      image: require("./assets/images/improve_deep_learning_certificate.png"),
      imageAlt: "Certification of Deep Learning",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/28U3P5AT652E?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"
        },
        {
          name: "Mathematical Optimization",
          url: ""
        },
        {
          name: "Deep Learning",
          url: ""
        }
      ]
    },
    {
      title: "Neural Networks and Deep Learning",
      subtitle: "December 27, 2021",
      image: require("./assets/images/neural_network_certificate_2.png"),
      imageAlt: "Certification of Deep Learning",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/42MPADWBBFKS"
        },
        {
          name: "Python Programming",
          url: ""
        },
        {
          name: "Artificial Neural Network)",
          url: ""
        }
      ]
    },
    {
      title: "Structuring Machine Learning Projects",
      subtitle: "December 29, 2021",
      image: require("./assets/images/ml_certificate.png"),
      imageAlt: "Certification of Machine Learning",
      footerLink: [
        {
          name: "Certification Link",
          url: "https://www.coursera.org/account/accomplishments/verify/NFJ5R8ATB6NC"
        },
        {
          name: "Machine Learning",
          url: ""
        },
        {
          name: "Multi-Task Learning",
          url: ""
        }
      ]
    }
  ],

  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "Fueled by an enthusiasm for development, I value the opportunity to share my experiences and learnings with others.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://dev.to/asormeil/javascript-python-similarities-and-differences-2abe",
      title: "JavaScript && Python, Similarities `and` Differences!",
      description:
        "Discover the intricate differences between JavaScript and Python: delving into the unique characteristics and comparative analysis of these two tech giants."
    },
    {
      url: "https://dev.to/asormeil/navigating-the-intricacies-of-this-and-self-in-javascript-and-python-ji4",
      title:
        'Navigating the Intricacies of "This" and "Self" in Javascript and Python',
      description:
        'A delve into the inheritance models of Javascript and Python, focusing on the "this" keyword in Javascript and the "self" reference in Python.'
    },
    {
      url: "https://medium.com/@asormeil/interviewer-have-you-ever-used-git-rebase-for-shared-branches-d9bf516307e7",
      title: "When do you use git rebase over git merge?",
      description:
        "The nuances of using the git rebase command in shared branches, showcasing the real-world application of everyday programming tools."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+1(506)230 8040",
  email_address: ["asma.sormeily@unb.ca", "asma.sormeily@outlook.com"]
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
