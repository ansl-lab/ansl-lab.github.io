// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-professor",
          title: "Professor",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/professor/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research-projects/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses taught at Sookmyung Women&#39;s University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-prof-seungjun-shin-has-joined-sookmyung-women-s-university-and-the-ai-native-systems-lab-ansl-is-now-recruiting-passionate-students",
          title: 'Prof. Seungjun Shin has joined Sookmyung Women’s University, and the AI-Native Systems Lab...',
          description: "",
          section: "News",},{id: "news-our-paper-neural-weight-compression-for-language-models-has-been-accepted-to-the-icml-2026-workshop-on-resource-adaptive-foundation-model-inference",
          title: 'Our paper, “Neural Weight Compression for Language Models,” has been accepted to the...',
          description: "",
          section: "News",},{id: "news-our-paper-hidden-state-relative-actuator-bounds-for-pid-style-activation-steering-in-language-models-has-been-accepted-to-ieee-signal-processing-letters",
          title: 'Our paper, “Hidden-State-Relative Actuator Bounds for PID-Style Activation Steering in Language Models,” has...',
          description: "",
          section: "News",},{id: "news-our-paper-restorekv-recovering-full-cache-behavior-under-aggressive-query-agnostic-kv-cache-eviction-is-now-available-on-arxiv-as-a-preprint-and-is-currently-ranked-1st-on-the-nvidia-kvpress-leaderboard",
          title: 'Our paper, “RestoreKV: Recovering Full-Cache Behavior Under Aggressive Query-Agnostic KV Cache Eviction,” is...',
          description: "",
          section: "News",},{id: "news-prof-seungjun-shin-s-paper-disentangling-activation-scaling-from-layer-wise-learning-rate-reweighting-at-the-final-representation-boundary-was-published-in-ieee-access",
          title: 'Prof. Seungjun Shin’s paper, “Disentangling Activation Scaling From Layer-Wise Learning-Rate Reweighting at the...',
          description: "",
          section: "News",},{id: "news-our-paper-neoprune-non-reconstructible-orthogonal-token-pruning-for-omni-modal-models-has-been-accepted-to-iclr-2027",
          title: 'Our paper, “NEOPrune: Non-rEconstructible Orthogonal Token Pruning for Omni Modal Models,” has been...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
