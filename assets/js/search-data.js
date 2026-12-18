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
  },{id: "nav-people",
          title: "People",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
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
        },{id: "news-prof-seungjun-shin-has-joined-sookmyung-women-s-university-and-the-ai-native-systems-lab-ansl-is-now-recruiting-passionate-students",
          title: 'Prof. Seungjun Shin has joined Sookmyung Women’s University, and the AI-Native Systems Lab...',
          description: "",
          section: "News",},{id: "news-our-paper-neural-weight-compression-for-language-models-has-been-accepted-to-the-icml-2026-workshop-on-resource-adaptive-foundation-model-inference",
          title: 'Our paper, “Neural Weight Compression for Language Models,” has been accepted to the...',
          description: "",
          section: "News",},{id: "news-our-paper-hidden-state-relative-actuator-bounds-for-pid-style-activation-steering-in-language-models-has-been-accepted-to-ieee-signal-processing-letters",
          title: 'Our paper, “Hidden-State-Relative Actuator Bounds for PID-Style Activation Steering in Language Models,” has...',
          description: "",
          section: "News",},{id: "news-our-paper-restorekv-recovering-full-cache-behavior-under-aggressive-query-agnostic-kv-cache-eviction-has-been-released-as-an-arxiv-preprint-and-ranked-1st-on-the-nvidia-kvpress-leaderboard",
          title: 'Our paper, “RestoreKV: Recovering Full-Cache Behavior Under Aggressive Query-Agnostic KV Cache Eviction,” has...',
          description: "",
          section: "News",},{id: "news-our-paper-disentangling-activation-scaling-from-layer-wise-learning-rate-reweighting-at-the-final-representation-boundary-has-been-published-in-ieee-access",
          title: 'Our paper, “Disentangling Activation Scaling From Layer-Wise Learning-Rate Reweighting at the Final Representation...',
          description: "",
          section: "News",},{id: "news-our-paper-neoprune-non-reconstructible-orthogonal-token-pruning-for-omni-modal-models-has-been-accepted-to-iclr-2027",
          title: 'Our paper, “NEOPrune: Non-rEconstructible Orthogonal Token Pruning for Omni Modal Models,” has been...',
          description: "",
          section: "News",},{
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
