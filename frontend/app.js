/**
 * AuraLearn LMS - Core Application Logic & State Engine
 * Framework-free, performant, modular vanilla JS architecture
 */

// Initial Data Catalog
const INITIAL_COURSES = [
  {
    id: 'course-fullstack-ai',
    title: 'Full-Stack AI Engineering with Next.js & PyTorch',
    category: 'AI & Engineering',
    difficulty: 'Intermediate',
    duration: '18 hours',
    lessonsCount: 24,
    rating: 4.9,
    reviewsCount: 1420,
    price: '$89.00',
    badge: 'Bestseller',
    color: 'from-blue-600 to-indigo-700',
    instructor: {
      name: 'Dr. Elena Vance',
      role: 'Principal AI Researcher at Neuromesh',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    description: 'Master the end-to-end architecture of deploying multimodal AI models, RAG pipelines, and high-performance Web APIs using Next.js 15, FastAPI, and vector databases.',
    progress: 65,
    enrolled: true,
    modules: [
      {
        id: 'mod-1',
        title: 'Module 1: Foundations of Modern AI Architecture',
        lessons: [
          {
            id: 'l-101',
            title: '1.1 System Architecture & Vector Embeddings Deep Dive',
            duration: '14:20',
            type: 'video',
            completed: true,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            summary: 'Understanding latent space representations, cosine similarity metrics, and indexing strategies with HNSW graphs.',
            transcript: [
              { time: '00:15', text: 'Welcome to modern AI architecture. Today we explore foundational embedding spaces.' },
              { time: '02:40', text: 'High-dimensional embeddings map semantic meaning into numerical vector coordinate clusters.' },
              { time: '06:10', text: 'Notice how HNSW (Hierarchical Navigable Small World) provides logarithmic search complexity.' },
              { time: '11:30', text: 'We connect our Next.js edge router directly to the distributed vector index.' }
            ],
            codeSnippet: `// Vector similarity calculation in TypeScript\nexport function cosineSimilarity(vecA: number[], vecB: number[]): number {\n  const dot = vecA.reduce((sum, a, idx) => sum + a * vecB[idx], 0);\n  const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));\n  const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));\n  return dot / (magA * magB);\n}`
          },
          {
            id: 'l-102',
            title: '1.2 High-Throughput RAG Pipelines & Chunking Strategies',
            duration: '18:45',
            type: 'video',
            completed: true,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            summary: 'Dynamic semantic chunking, metadata enrichment, re-ranking pipelines with Cohere, and context window optimization.',
            transcript: [
              { time: '00:30', text: 'Naive fixed-size chunking frequently splits critical context sentences across boundaries.' },
              { time: '05:15', text: 'Semantic chunking leverages sliding window perplexity boundaries to preserve context.' },
              { time: '12:00', text: 'Implementing a cross-encoder reranker improves top-5 precision by over 38%.' }
            ],
            codeSnippet: `def semantic_chunk(text: str, threshold: float = 0.85) -> list[str]:\n    sentences = split_sentences(text)\n    embeddings = model.encode(sentences)\n    chunks = []\n    # Group contiguous sentences based on similarity threshold\n    return chunks`
          },
          {
            id: 'l-103',
            title: '1.3 Assessment: Vector DBs & Retrieval Quiz',
            duration: '10 Questions',
            type: 'quiz',
            completed: true,
            quizId: 'quiz-ai-1'
          }
        ]
      },
      {
        id: 'mod-2',
        title: 'Module 2: Real-time Streaming & Agentic Workflows',
        lessons: [
          {
            id: 'l-201',
            title: '2.1 Server-Sent Events (SSE) & WebSocket Orchestration',
            duration: '22:10',
            type: 'video',
            completed: false,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            summary: 'Build robust token streaming pipelines with backpressure handling and reconnection tolerance.',
            transcript: [
              { time: '01:05', text: 'Server-Sent Events provide lightweight unidirectional token streaming over HTTP/2.' },
              { time: '08:45', text: 'Backpressure occurs when the client DOM renderer falls behind high-speed LLM generation.' }
            ],
            codeSnippet: `const response = await fetch('/api/chat', {\n  method: 'POST',\n  body: JSON.stringify({ prompt })\n});\nconst reader = response.body.getReader();\nconst decoder = new TextDecoder();`
          },
          {
            id: 'l-202',
            title: '2.2 Multi-Agent Tool Calling with Function Schemas',
            duration: '25:30',
            type: 'video',
            completed: false,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            summary: 'Pydantic structured schemas, cyclic tool execution loops, and sandboxed code execution.',
            transcript: [
              { time: '00:50', text: 'Structured tool calling transforms unstructured language into validated JSON commands.' }
            ],
            codeSnippet: `class DatabaseQueryTool(BaseModel):\n    sql_query: str = Field(description="Strictly sanitized read-only PostgreSQL query")\n    limit: int = 50`
          }
        ]
      }
    ]
  },
  {
    id: 'course-design-systems',
    title: 'Agency-Grade Design Systems in Figma & Tailwind',
    category: 'Design Systems',
    difficulty: 'Advanced',
    duration: '12 hours',
    lessonsCount: 18,
    rating: 4.95,
    reviewsCount: 980,
    price: '$75.00',
    badge: 'Trending',
    color: 'from-purple-600 to-pink-600',
    instructor: {
      name: 'Julian Ross',
      role: 'Head of Product Design at Studio Mono',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    description: 'Construct bulletproof design tokens, dark/light modes, accessible interactive components, and auto-sync pipelines from Figma Variables to Tailwind CSS.',
    progress: 30,
    enrolled: true,
    modules: [
      {
        id: 'mod-ds-1',
        title: 'Module 1: Semantic Token Architectures',
        lessons: [
          {
            id: 'l-ds-101',
            title: '1.1 Three-Tier Token Hierarchies: Global, Semantic, Component',
            duration: '16:15',
            type: 'video',
            completed: true,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            summary: 'Eliminate hardcoded values forever by mapping raw color palettes to contextual semantic primitives.',
            transcript: [
              { time: '00:20', text: 'A robust design system separates primitive values from semantic usage contexts.' }
            ],
            codeSnippet: `:root {\n  --color-primary-base: #4F46E5;\n  --color-surface-bg: #0B0F19;\n  --color-text-main: #F9FAFB;\n}`
          },
          {
            id: 'l-ds-102',
            title: '1.2 Design System Tokens Knowledge Check',
            duration: '5 Questions',
            type: 'quiz',
            completed: false,
            quizId: 'quiz-ds-1'
          }
        ]
      }
    ]
  },
  {
    id: 'course-cloud-kubernetes',
    title: 'Production Kubernetes & Cloud-Native Security',
    category: 'DevOps & Cloud',
    difficulty: 'Advanced',
    duration: '20 hours',
    lessonsCount: 30,
    rating: 4.88,
    reviewsCount: 760,
    price: '$95.00',
    badge: 'Enterprise',
    color: 'from-emerald-600 to-teal-700',
    instructor: {
      name: 'Amina Al-Mansoor',
      role: 'Principal SRE & CNCF Ambassador',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
    },
    description: 'Deploy zero-trust multi-cluster Kubernetes topologies, configure Cilium eBPF network security policies, and manage GitOps with ArgoCD.',
    progress: 0,
    enrolled: false,
    modules: [
      {
        id: 'mod-k8s-1',
        title: 'Module 1: eBPF & Kernel-Level Observability',
        lessons: [
          {
            id: 'l-k8s-101',
            title: '1.1 Introduction to Cilium & Network Policies',
            duration: '19:40',
            type: 'video',
            completed: false,
            videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
            summary: 'Understanding packet routing bypass with eBPF programs loaded directly into the Linux kernel socket layer.',
            transcript: [
              { time: '00:10', text: 'Cilium replaces iptables overhead with fast eBPF kernel JIT programs.' }
            ],
            codeSnippet: `apiVersion: "cilium.io/v2"\nkind: CiliumNetworkPolicy\nmetadata:\n  name: "secure-lms-backend"\nspec:\n  endpointSelector:\n    matchLabels:\n      app: lms-api\n  ingress:\n  - fromEndpoints:\n    - matchLabels:\n        app: lms-frontend`
          }
        ]
      }
    ]
  }
];

const QUIZZES = {
  'quiz-ai-1': {
    title: 'Vector Embeddings & Retrieval Mastery Quiz',
    timeLimitSeconds: 300,
    passingScore: 75,
    questions: [
      {
        id: 'q1',
        prompt: 'What mathematical metric is most commonly utilized to calculate semantic similarity between normalized vector embeddings?',
        options: [
          { id: 'opt-a', text: 'Euclidean Manhattan Taxicab Distance' },
          { id: 'opt-b', text: 'Cosine Similarity (Dot product of unit vectors)', correct: true },
          { id: 'opt-c', text: 'Levenstein Edit Distance' },
          { id: 'opt-d', text: 'Hamming XOR Distance' }
        ],
        explanation: 'Cosine similarity measures the angle between vectors rather than magnitude, making it ideal for high-dimensional semantic clustering.'
      },
      {
        id: 'q2',
        prompt: 'Which indexing algorithm constructs hierarchical graph layers for sub-linear nearest-neighbor search?',
        options: [
          { id: 'opt-a', text: 'HNSW (Hierarchical Navigable Small World)', correct: true },
          { id: 'opt-b', text: 'B-Tree Binary Indexing' },
          { id: 'opt-c', text: 'Linear Brute-Force Scan' },
          { id: 'opt-d', text: 'Radix Trie Partitioning' }
        ],
        explanation: 'HNSW builds multi-layer skip-list graphs where upper layers facilitate coarse fast hops and lower layers refine exact nearest neighbors.'
      },
      {
        id: 'q3',
        prompt: 'Why is a Cross-Encoder Reranker preferred over a Bi-Encoder for final top-k precision ranking in RAG pipelines?',
        options: [
          { id: 'opt-a', text: 'It requires zero GPU compute compared to bi-encoders.' },
          { id: 'opt-b', text: 'It computes full cross-attention between query tokens and document tokens simultaneously.', correct: true },
          { id: 'opt-c', text: 'It pre-computes embeddings during database indexing time.' },
          { id: 'opt-d', text: 'It truncates long context documents to under 128 characters.' }
        ],
        explanation: 'Cross-encoders evaluate the joint interaction between query and document tokens, yielding significantly higher relevance scoring at the cost of per-query latency.'
      }
    ]
  },
  'quiz-ds-1': {
    title: 'Design System Tokens & Tiering Assessment',
    timeLimitSeconds: 240,
    passingScore: 80,
    questions: [
      {
        id: 'q-ds-1',
        prompt: 'Which token tier should application component CSS classes directly reference?',
        options: [
          { id: 'a', text: 'Global Primitive Tokens (e.g. `color-blue-500`)' },
          { id: 'b', text: 'Semantic Intent Tokens (e.g. `color-surface-elevated` or `color-primary-active`)', correct: true },
          { id: 'c', text: 'Hardcoded Hex strings' },
          { id: 'd', text: 'Operating system native color pickers' }
        ],
        explanation: 'Semantic intent tokens decouple visual theme switching (light/dark/high-contrast) from hardcoded primitive hex codes.'
      }
    ]
  }
};

// Application State Management
class LMSApp {
  constructor() {
    this.courses = this.loadState('auralearn_courses', INITIAL_COURSES);
    this.currentView = 'catalog'; // 'catalog' | 'player' | 'dashboard' | 'instructor'
    this.activeCourseId = 'course-fullstack-ai';
    this.activeLessonId = 'l-101';
    this.theme = localStorage.getItem('auralearn_theme') || 'dark';
    this.userXP = parseInt(localStorage.getItem('auralearn_xp') || '1450', 10);
    this.streakDays = parseInt(localStorage.getItem('auralearn_streak') || '7', 10);
    this.notes = this.loadState('auralearn_notes', [
      { id: 'n1', lessonId: 'l-101', timestamp: '02:40', text: 'Cosine similarity is scale-invariant because dividing by magnitudes normalizes the vector scale.', createdAt: 'Aug 29, 2026' }
    ]);
    this.quizState = null;
    this.searchQuery = '';
    this.selectedCategory = 'all';

    this.initDOM();
    this.applyTheme(this.theme);
    this.setupEventListeners();
    this.render();
  }

  loadState(key, fallback) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  saveState(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save failed', e);
    }
  }

  initDOM() {
    this.dom = {
      appRoot: document.getElementById('app-root'),
      viewCatalog: document.getElementById('view-catalog'),
      viewPlayer: document.getElementById('view-player'),
      viewDashboard: document.getElementById('view-dashboard'),
      viewInstructor: document.getElementById('view-instructor'),
      navLinks: document.querySelectorAll('.nav-tab-btn'),
      themeToggleBtn: document.getElementById('theme-toggle-btn'),
      userStreakDisplay: document.getElementById('user-streak-display'),
      userXPDisplay: document.getElementById('user-xp-display'),
      modalContainer: document.getElementById('modal-container'),
      toastContainer: document.getElementById('toast-container')
    };
  }

  applyTheme(theme) {
    this.theme = theme;
    localStorage.setItem('auralearn_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
      if (this.dom.themeToggleBtn) {
        this.dom.themeToggleBtn.innerHTML = `
          <svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        `;
      }
    } else {
      document.documentElement.classList.remove('light-theme');
      if (this.dom.themeToggleBtn) {
        this.dom.themeToggleBtn.innerHTML = `
          <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        `;
      }
    }
  }

  showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const bgClass = type === 'success' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-indigo-600 border-indigo-500 text-white';
    toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl text-sm font-medium animate-bounce transition-all duration-300 ${bgClass}`;
    toast.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
      <span>${message}</span>
    `;
    this.dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  setupEventListeners() {
    // Nav Tabs Switcher
    this.dom.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const view = link.getAttribute('data-view');
        this.switchView(view);
      });
    });

    // Theme toggle
    if (this.dom.themeToggleBtn) {
      this.dom.themeToggleBtn.addEventListener('click', () => {
        this.applyTheme(this.theme === 'dark' ? 'light' : 'dark');
      });
    }

    // Global Search & Filter
    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'course-search-input') {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderCatalogCourses();
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target && e.target.classList.contains('category-pill')) {
        document.querySelectorAll('.category-pill').forEach(btn => btn.classList.remove('active', 'bg-indigo-600', 'text-white'));
        e.target.classList.add('active', 'bg-indigo-600', 'text-white');
        this.selectedCategory = e.target.getAttribute('data-category');
        this.renderCatalogCourses();
      }
    });
  }

  switchView(viewName) {
    this.currentView = viewName;
    document.querySelectorAll('.app-view').forEach(view => view.classList.add('hidden'));
    this.dom.navLinks.forEach(link => {
      if (link.getAttribute('data-view') === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.render();
  }

  getActiveCourse() {
    return this.courses.find(c => c.id === this.activeCourseId) || this.courses[0];
  }

  getActiveLesson() {
    const course = this.getActiveCourse();
    for (const mod of course.modules) {
      for (const les of mod.lessons) {
        if (les.id === this.activeLessonId) return { course, module: mod, lesson: les };
      }
    }
    return { course, module: course.modules[0], lesson: course.modules[0].lessons[0] };
  }

  calculateCourseProgress(course) {
    let total = 0;
    let completed = 0;
    course.modules.forEach(m => {
      m.lessons.forEach(l => {
        total++;
        if (l.completed) completed++;
      });
    });
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  }

  getNextLesson(course) {
    for (const mod of course.modules) {
      for (const les of mod.lessons) {
        if (!les.completed) return les;
      }
    }
    return null; // all completed
  }

  markLessonComplete(lessonId) {
    let changed = false;
    this.courses.forEach(course => {
      course.modules.forEach(mod => {
        mod.lessons.forEach(les => {
          if (les.id === lessonId) {
            les.completed = true;
            changed = true;
          }
        });
      });
      course.progress = this.calculateCourseProgress(course);
    });

    if (changed) {
      this.userXP += 100;
      localStorage.setItem('auralearn_xp', this.userXP.toString());
      this.saveState('auralearn_courses', this.courses);
      this.showToast('Lesson marked as completed! (+100 XP)', 'success');
      this.render();
    }
  }

  enrollInCourse(courseId) {
    const course = this.courses.find(c => c.id === courseId);
    if (course) {
      course.enrolled = true;
      this.saveState('auralearn_courses', this.courses);
      this.showToast(`Successfully enrolled in ${course.title}!`, 'success');
      this.activeCourseId = courseId;
      this.activeLessonId = course.modules[0].lessons[0].id;
      this.switchView('player');
    }
  }

  render() {
    if (this.dom.userStreakDisplay) this.dom.userStreakDisplay.innerText = `${this.streakDays} Days`;
    if (this.dom.userXPDisplay) this.dom.userXPDisplay.innerText = `${this.userXP} XP`;

    switch (this.currentView) {
      case 'catalog':
        this.renderCatalog();
        break;
      case 'player':
        this.renderPlayer();
        break;
      case 'dashboard':
        this.renderDashboard();
        break;
      case 'instructor':
        this.renderInstructor();
        break;
    }
  }

  /* -------------------------------------------------------------
   * 1. CATALOG / MARKETPLACE VIEW
   * ------------------------------------------------------------- */
  renderCatalog() {
    const container = document.getElementById('catalog-content');
    if (!container) return;

    const enrolledCourses = this.courses.filter(c => c.enrolled);

    container.innerHTML = `
      <!-- HERO: Full-bleed background image + headline + CTA -->
      <section class="relative w-full rounded-3xl overflow-hidden mb-10 shadow-2xl" style="min-height:420px;">
        <div class="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&auto=format&fit=crop&q=85"
            alt="Hero background" class="w-full h-full object-cover object-center" style="filter:brightness(0.35);" />
          <div class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-indigo-950/50 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-app)] to-transparent"></div>
        </div>
        <div class="relative z-10 flex flex-col justify-center px-8 sm:px-14 py-16 sm:py-20 max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6 w-fit">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            AuraLearn &middot; 2026 Curriculum
          </div>
          <h1 class="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-6 drop-shadow-xl">
            Master the Skills<br/>
            <span class="bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400 bg-clip-text text-transparent">
              that Define Tomorrow.
            </span>
          </h1>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
            Hands-on, structured learning paths from world-class practitioners. Runnable code sandboxes, real assessment feedback, and verifiable credentials.
          </p>
          <div class="flex flex-wrap items-center gap-4">
            <button onclick="document.getElementById('browse-catalog-section').scrollIntoView({behavior:'smooth'})"
              class="px-7 py-3.5 rounded-2xl btn-primary text-sm font-bold shadow-xl shadow-indigo-500/30 flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              Browse All Courses
            </button>
            ${enrolledCourses.length > 0 ? `
              <button onclick="document.getElementById('dashboard-overview-section').scrollIntoView({behavior:'smooth'})"
                class="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold transition-all backdrop-blur-sm">
                Continue Learning
              </button>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10">
            <div class="text-center">
              <span class="block text-2xl font-extrabold text-white">3,160+</span>
              <span class="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Active Learners</span>
            </div>
            <div class="w-px h-8 bg-white/10"></div>
            <div class="text-center">
              <span class="block text-2xl font-extrabold text-white">12</span>
              <span class="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Expert Courses</span>
            </div>
            <div class="w-px h-8 bg-white/10"></div>
            <div class="text-center">
              <span class="block text-2xl font-extrabold text-white">4.92&#9733;</span>
              <span class="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Avg Rating</span>
            </div>
            <div class="w-px h-8 bg-white/10"></div>
            <div class="text-center">
              <span class="block text-2xl font-extrabold text-white">76%</span>
              <span class="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Completion Rate</span>
            </div>
          </div>
        </div>
      </section>

      <!-- DASHBOARD HEADING + COURSE OVERVIEW BLOCK -->
      ${enrolledCourses.length > 0 ? `
      <section id="dashboard-overview-section" class="mb-12">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-100 tracking-tight">Dashboard</h2>
            <p class="text-sm text-slate-400 mt-0.5">Welcome back, Alex &mdash; pick up where you left off.</p>
          </div>
          <button onclick="app.switchView('dashboard')" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
            Full Dashboard
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <!-- Course Overview Card -->
        <div class="card-elevated rounded-3xl overflow-hidden">
          <!-- Header row -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-surface-elevated)]">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span class="text-sm font-bold text-slate-100">Course Overview</span>
              <span class="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 text-[11px] font-bold">${enrolledCourses.length} In Progress</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs text-slate-400">&#128293; ${this.streakDays}-day streak</span>
              <span class="text-xs text-indigo-400 font-bold">&#9889; ${this.userXP} XP</span>
            </div>
          </div>
          <!-- Course rows -->
          <div class="divide-y divide-[var(--border-color)]">
            ${enrolledCourses.map(course => {
              const nextLesson = this.getNextLesson(course);
              return `
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 hover:bg-[var(--bg-surface-elevated)] transition-colors group">
                <div class="flex items-start gap-4">
                  <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white flex-shrink-0 shadow-md">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.636-6.364l.707.707M12 21v-1" />
                    </svg>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-0.5">
                      <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">${course.category}</span>
                      <span class="text-[11px] text-slate-600">&middot;</span>
                      <span class="text-[11px] font-semibold text-indigo-400">${course.difficulty}</span>
                    </div>
                    <h3 class="text-sm font-bold text-slate-100 group-hover:text-indigo-300 transition-colors truncate">${course.title}</h3>
                    ${nextLesson
                      ? `<p class="text-xs text-slate-400 mt-0.5 truncate">Next: ${nextLesson.title}</p>`
                      : `<p class="text-xs text-emerald-400 mt-0.5 font-semibold">&#10003; Course Completed</p>`}
                    <div class="flex items-center gap-3 mt-2.5">
                      <div class="flex-1 max-w-[180px] h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-500 ${course.progress >= 100 ? 'bg-emerald-500' : 'bg-indigo-500'}" style="width:${course.progress}%"></div>
                      </div>
                      <span class="text-[11px] font-mono font-bold ${course.progress >= 100 ? 'text-emerald-400' : 'text-indigo-400'}">${course.progress}%</span>
                    </div>
                  </div>
                </div>
                <button onclick="app.launchCourse('${course.id}')"
                  class="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary text-xs font-bold w-full sm:w-auto justify-center shadow-md">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Resume
                </button>
              </div>`;
            }).join('')}
          </div>
          <!-- Footer row -->
          <div class="px-6 py-3 bg-[var(--bg-surface-elevated)] border-t border-[var(--border-color)] flex items-center justify-between">
            <span class="text-xs text-slate-400">
              ${enrolledCourses.reduce((a, c) => a + (c.progress >= 100 ? 1 : 0), 0)} completed &middot; ${enrolledCourses.filter(c => c.progress < 100).length} in progress
            </span>
            <button onclick="app.showCertificateModal()" class="text-xs text-amber-400 hover:text-amber-300 font-semibold">
              &#127942; View Certificate
            </button>
          </div>
        </div>
      </section>` : ''}

      <!-- BROWSE CATALOG SECTION -->
      <section id="browse-catalog-section">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 class="text-xl font-extrabold text-slate-100">Browse Catalog</h2>
            <p class="text-xs text-slate-400 mt-0.5">${this.courses.length} courses across ${[...new Set(this.courses.map(c => c.category))].length} disciplines</p>
          </div>
          <div class="relative">
            <svg class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input id="course-search-input" type="text" placeholder="Search courses..."
              value="${this.searchQuery}"
              class="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-64" />
          </div>
        </div>
        <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          <button class="category-pill px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${this.selectedCategory === 'all' ? 'active bg-indigo-600 text-white' : 'bg-[var(--bg-surface)] border border-[var(--border-color)] text-slate-300 hover:border-indigo-500'}" data-category="all">All Disciplines</button>
          <button class="category-pill px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${this.selectedCategory === 'AI & Engineering' ? 'active bg-indigo-600 text-white' : 'bg-[var(--bg-surface)] border border-[var(--border-color)] text-slate-300 hover:border-indigo-500'}" data-category="AI & Engineering">AI &amp; Machine Learning</button>
          <button class="category-pill px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${this.selectedCategory === 'Design Systems' ? 'active bg-indigo-600 text-white' : 'bg-[var(--bg-surface)] border border-[var(--border-color)] text-slate-300 hover:border-indigo-500'}" data-category="Design Systems">Design Systems &amp; UI</button>
          <button class="category-pill px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${this.selectedCategory === 'DevOps & Cloud' ? 'active bg-indigo-600 text-white' : 'bg-[var(--bg-surface)] border border-[var(--border-color)] text-slate-300 hover:border-indigo-500'}" data-category="DevOps & Cloud">DevOps &amp; Cloud-Native</button>
        </div>
        <div id="catalog-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
      </section>
    `;

    this.renderCatalogCourses();
  }



  renderCatalogCourses() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const filtered = this.courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(this.searchQuery) || course.description.toLowerCase().includes(this.searchQuery);
      const matchesCat = this.selectedCategory === 'all' || course.category === this.selectedCategory;
      return matchesSearch && matchesCat;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-16 text-center card-elevated rounded-3xl p-8">
          <div class="w-16 h-16 rounded-full bg-slate-800 mx-auto flex items-center justify-center mb-4 text-slate-400">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-lg font-bold text-slate-100 mb-1">No courses found</h3>
          <p class="text-slate-400 text-sm">Try broadening your search term or select another category filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(course => `
      <div class="card-elevated rounded-2xl overflow-hidden flex flex-col justify-between group">
        <div>
          <!-- Card Header Banner -->
          <div class="h-44 bg-gradient-to-br ${course.color} p-5 flex flex-col justify-between relative overflow-hidden">
            <div class="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div class="flex items-center justify-between z-10">
              <span class="px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide uppercase border border-white/10">
                ${course.category}
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-amber-500/90 text-slate-950 text-[11px] font-bold tracking-wide uppercase">
                ${course.badge}
              </span>
            </div>
            <div class="z-10">
              <span class="text-xs font-semibold text-white/80">${course.difficulty} • ${course.duration}</span>
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-6">
            <div class="flex items-center gap-1 text-amber-400 text-xs font-bold mb-2">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>${course.rating}</span>
              <span class="text-slate-400 font-normal">(${course.reviewsCount} reviews)</span>
            </div>
            
            <h3 class="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors leading-snug mb-2">
              ${course.title}
            </h3>
            <p class="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-5">
              ${course.description}
            </p>

            <!-- Instructor snippet -->
            <div class="flex items-center gap-3 pt-4 border-t border-slate-800">
              <img src="${course.instructor.avatar}" alt="${course.instructor.name}" class="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20" />
              <div class="text-xs">
                <p class="font-semibold text-slate-200">${course.instructor.name}</p>
                <p class="text-[11px] text-slate-400 truncate max-w-[170px]">${course.instructor.role}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="p-6 pt-0">
          ${course.enrolled ? `
            <div class="mb-3">
              <div class="flex justify-between text-xs font-semibold mb-1">
                <span class="text-slate-400">Progress</span>
                <span class="text-indigo-400">${course.progress}%</span>
              </div>
              <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-indigo-500 rounded-full" style="width: ${course.progress}%"></div>
              </div>
            </div>
            <button onclick="app.launchCourse('${course.id}')" class="w-full py-2.5 rounded-xl btn-primary text-xs font-bold flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Continue Learning</span>
            </button>
          ` : `
            <div class="flex items-center justify-between pt-2">
              <span class="text-lg font-extrabold text-slate-100">${course.price}</span>
              <button onclick="app.enrollInCourse('${course.id}')" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md hover:shadow-indigo-500/25 transition-all">
                Enroll Now
              </button>
            </div>
          `}
        </div>
      </div>
    `).join('');
  }

  launchCourse(courseId) {
    this.activeCourseId = courseId;
    const course = this.getActiveCourse();
    // find first uncompleted lesson, or default to first
    let targetLesson = course.modules[0].lessons[0];
    for (const mod of course.modules) {
      for (const les of mod.lessons) {
        if (!les.completed) {
          targetLesson = les;
          break;
        }
      }
      if (!targetLesson.completed) break;
    }
    this.activeLessonId = targetLesson.id;
    this.switchView('player');
  }

  /* -------------------------------------------------------------
   * 2. IMMERSIVE LEARNING PLAYER VIEW
   * ------------------------------------------------------------- */
  renderPlayer() {
    const container = document.getElementById('player-content');
    if (!container) return;

    const { course, module, lesson } = this.getActiveLesson();
    const progress = this.calculateCourseProgress(course);

    container.innerHTML = `
      <!-- Breadcrumb & Top Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div>
          <div class="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <button onclick="app.switchView('catalog')" class="hover:text-indigo-400">Courses</button>
            <span>/</span>
            <span class="text-slate-300 font-medium truncate max-w-[200px]">${course.title}</span>
            <span>/</span>
            <span class="text-indigo-400 font-semibold">${module.title.split(':')[0]}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-100">${lesson.title}</h2>
        </div>
        
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex flex-col items-end">
            <span class="text-xs text-slate-400">Overall Progress</span>
            <span class="text-xs font-bold text-indigo-400">${progress}% Completed</span>
          </div>
          ${lesson.completed ? `
            <span class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Completed
            </span>
          ` : `
            <button onclick="app.markLessonComplete('${lesson.id}')" class="px-4 py-2 rounded-xl btn-primary text-xs font-semibold flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Mark Complete</span>
            </button>
          `}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Main Stage (Video Player or Quiz Engine) -->
        <div class="lg:col-span-8 flex flex-col gap-6">
          ${lesson.type === 'video' ? `
            <!-- Video Cinema Container -->
            <div class="relative bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group aspect-video flex items-center justify-center">
              <video 
                id="main-video-element" 
                src="${lesson.videoSrc}" 
                class="w-full h-full object-cover"
                controls
                poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80"
              ></video>
            </div>

            <!-- Video Player Metadata & Tab Suite -->
            <div class="card-elevated rounded-2xl p-6">
              <div class="flex items-center gap-4 border-b border-slate-800 pb-3 mb-5">
                <button class="player-tab-btn active text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 text-white" data-tab="tab-overview">Overview</button>
                <button class="player-tab-btn text-xs font-bold px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200" data-tab="tab-transcript">Interactive Transcript</button>
                <button class="player-tab-btn text-xs font-bold px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200" data-tab="tab-code">Code & Resources</button>
                <button class="player-tab-btn text-xs font-bold px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200" data-tab="tab-notes">My Notes</button>
              </div>

              <!-- Tab: Overview -->
              <div id="tab-overview" class="player-tab-pane">
                <h4 class="text-sm font-bold text-slate-100 mb-2">Lesson Summary</h4>
                <p class="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">${lesson.summary || 'Detailed procedural guide and concept decomposition.'}</p>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                  <div>
                    <span class="text-slate-400 block mb-1">Instructor</span>
                    <span class="font-semibold text-slate-200">${course.instructor.name}</span>
                  </div>
                  <div>
                    <span class="text-slate-400 block mb-1">Target Skill XP</span>
                    <span class="font-semibold text-amber-400">+100 XP upon completion</span>
                  </div>
                </div>
              </div>

              <!-- Tab: Transcript -->
              <div id="tab-transcript" class="player-tab-pane hidden">
                <div class="space-y-3">
                  ${(lesson.transcript || []).map(t => `
                    <div class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-800/60 transition-colors group cursor-pointer" onclick="app.seekVideo('${t.time}')">
                      <span class="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-xs font-mono font-bold">${t.time}</span>
                      <p class="text-slate-300 text-xs leading-relaxed group-hover:text-slate-100">${t.text}</p>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Tab: Code -->
              <div id="tab-code" class="player-tab-pane hidden">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono text-slate-400">Implementation Example</span>
                  <button onclick="app.copyCodeSnippet()" class="text-xs px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300">Copy Snippet</button>
                </div>
                <pre class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto"><code>${lesson.codeSnippet || '// No code snippet for this lesson.'}</code></pre>
              </div>

              <!-- Tab: Notes -->
              <div id="tab-notes" class="player-tab-pane hidden">
                <div class="flex items-center gap-2 mb-4">
                  <input id="new-note-input" type="text" placeholder="Write a timestamped note..." class="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500" />
                  <button onclick="app.addNote('${lesson.id}')" class="px-4 py-2 rounded-xl btn-primary text-xs font-semibold">Add Note</button>
                </div>
                <div id="lesson-notes-list" class="space-y-2">
                  ${this.renderNotesList(lesson.id)}
                </div>
              </div>
            </div>
          ` : `
            <!-- Quiz Assessment Interactive Container -->
            <div id="quiz-player-mount" class="card-elevated rounded-3xl p-6 sm:p-8">
              ${this.renderQuizInline(lesson.quizId)}
            </div>
          `}
        </div>

        <!-- Sidebar Curriculum Playlist -->
        <div class="lg:col-span-4 flex flex-col gap-6">
          <div class="card-elevated rounded-3xl p-6">
            <h3 class="text-base font-bold text-slate-100 mb-1">Course Curriculum</h3>
            <p class="text-xs text-slate-400 mb-5">${course.modules.length} Modules • ${course.lessonsCount || 10} Total Lessons</p>

            <div class="space-y-4">
              ${course.modules.map((mod, modIdx) => `
                <div class="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/40">
                  <div class="px-4 py-3 bg-slate-800/60 font-semibold text-xs text-slate-200 flex items-center justify-between">
                    <span class="truncate">${mod.title}</span>
                    <span class="text-[11px] text-slate-400">${mod.lessons.filter(l => l.completed).length}/${mod.lessons.length}</span>
                  </div>
                  <div class="divide-y divide-slate-800/60">
                    ${mod.lessons.map(les => `
                      <button 
                        onclick="app.selectLesson('${course.id}', '${les.id}')" 
                        class="w-full px-4 py-3 flex items-center justify-between text-left transition-all hover:bg-slate-800/80 ${les.id === lesson.id ? 'bg-indigo-600/15 border-l-4 border-indigo-500 text-indigo-300' : 'text-slate-300'}"
                      >
                        <div class="flex items-center gap-3 truncate">
                          ${les.completed ? `
                            <svg class="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          ` : les.type === 'quiz' ? `
                            <svg class="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          ` : `
                            <svg class="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            </svg>
                          `}
                          <span class="text-xs font-medium truncate">${les.title}</span>
                        </div>
                        <span class="text-[11px] font-mono text-slate-500 pl-2 flex-shrink-0">${les.duration}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.setupPlayerTabListeners();
  }

  setupPlayerTabListeners() {
    document.querySelectorAll('.player-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.player-tab-btn').forEach(b => b.classList.remove('active', 'bg-indigo-600', 'text-white'));
        document.querySelectorAll('.player-tab-pane').forEach(p => p.classList.add('hidden'));

        btn.classList.add('active', 'bg-indigo-600', 'text-white');
        const target = document.getElementById(btn.getAttribute('data-tab'));
        if (target) target.classList.remove('hidden');
      });
    });
  }

  selectLesson(courseId, lessonId) {
    this.activeCourseId = courseId;
    this.activeLessonId = lessonId;
    this.render();
  }

  seekVideo(timeStr) {
    const video = document.getElementById('main-video-element');
    if (!video) return;
    const parts = timeStr.split(':');
    const seconds = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    video.currentTime = seconds;
    video.play();
  }

  copyCodeSnippet() {
    const { lesson } = this.getActiveLesson();
    if (lesson.codeSnippet) {
      navigator.clipboard.writeText(lesson.codeSnippet);
      this.showToast('Code snippet copied to clipboard!', 'success');
    }
  }

  renderNotesList(lessonId) {
    const relevant = this.notes.filter(n => n.lessonId === lessonId);
    if (relevant.length === 0) {
      return `<p class="text-slate-400 text-xs py-4 text-center">No notes saved for this lesson yet.</p>`;
    }
    return relevant.map(note => `
      <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-start justify-between gap-3">
        <div>
          <span class="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono font-bold text-[10px] mr-2">${note.timestamp}</span>
          <span class="text-slate-200 leading-relaxed">${note.text}</span>
        </div>
        <button onclick="app.deleteNote('${note.id}')" class="text-slate-500 hover:text-rose-400">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    `).join('');
  }

  addNote(lessonId) {
    const input = document.getElementById('new-note-input');
    if (!input || !input.value.trim()) return;

    const video = document.getElementById('main-video-element');
    let timestamp = '00:00';
    if (video) {
      const mins = Math.floor(video.currentTime / 60).toString().padStart(2, '0');
      const secs = Math.floor(video.currentTime % 60).toString().padStart(2, '0');
      timestamp = `${mins}:${secs}`;
    }

    const note = {
      id: 'n-' + Date.now(),
      lessonId,
      timestamp,
      text: input.value.trim(),
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    this.notes.push(note);
    this.saveState('auralearn_notes', this.notes);
    input.value = '';
    const container = document.getElementById('lesson-notes-list');
    if (container) container.innerHTML = this.renderNotesList(lessonId);
    this.showToast('Timestamped note saved!', 'success');
  }

  deleteNote(noteId) {
    this.notes = this.notes.filter(n => n.id !== noteId);
    this.saveState('auralearn_notes', this.notes);
    const { lesson } = this.getActiveLesson();
    const container = document.getElementById('lesson-notes-list');
    if (container) container.innerHTML = this.renderNotesList(lesson.id);
  }

  /* -------------------------------------------------------------
   * 3. INTERACTIVE QUIZ ENGINE
   * ------------------------------------------------------------- */
  renderQuizInline(quizId) {
    const quiz = QUIZZES[quizId] || QUIZZES['quiz-ai-1'];
    if (!this.quizState || this.quizState.quizId !== quizId) {
      this.quizState = {
        quizId,
        currentIndex: 0,
        selectedAnswers: {},
        isSubmitted: false,
        score: 0
      };
    }

    const qState = this.quizState;
    const currentQ = quiz.questions[qState.currentIndex];

    if (qState.isSubmitted) {
      const passed = qState.score >= quiz.passingScore;
      return `
        <div class="text-center py-8">
          <div class="w-20 h-20 rounded-full ${passed ? 'bg-emerald-500/20 text-emerald-400 ring-4 ring-emerald-500/30' : 'bg-rose-500/20 text-rose-400 ring-4 ring-rose-500/30'} mx-auto flex items-center justify-center mb-6">
            ${passed ? `
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ` : `
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            `}
          </div>

          <h3 class="text-2xl font-bold text-slate-100 mb-2">${passed ? 'Assessment Mastered!' : 'Passing Threshold Not Reached'}</h3>
          <p class="text-slate-300 text-sm max-w-md mx-auto mb-6">
            You scored <strong class="${passed ? 'text-emerald-400' : 'text-rose-400'} font-extrabold text-lg">${qState.score}%</strong> (Passing score: ${quiz.passingScore}%).
          </p>

          <!-- Question Review Breakdown -->
          <div class="text-left space-y-4 max-w-2xl mx-auto mb-8">
            ${quiz.questions.map((q, idx) => {
              const userAns = qState.selectedAnswers[q.id];
              const isCorrect = q.options.find(o => o.id === userAns)?.correct;
              return `
                <div class="p-4 rounded-2xl ${isCorrect ? 'bg-emerald-950/30 border border-emerald-500/30' : 'bg-rose-950/30 border border-rose-500/30'}">
                  <div class="flex items-center gap-2 mb-2">
                    <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'}">${idx + 1}</span>
                    <span class="text-xs font-semibold text-slate-200">${q.prompt}</span>
                  </div>
                  <p class="text-xs text-slate-400 ml-8">${q.explanation}</p>
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex items-center justify-center gap-4">
            <button onclick="app.resetQuiz('${quizId}')" class="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold">
              Retake Assessment
            </button>
            ${passed ? `
              <button onclick="app.markLessonComplete('${this.activeLessonId}')" class="px-6 py-2.5 rounded-xl btn-primary text-xs font-semibold">
                Claim Reward & Complete (+100 XP)
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    return `
      <div>
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <span class="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">Assessment Mode</span>
            <h3 class="text-lg font-bold text-slate-100 mt-2">${quiz.title}</h3>
          </div>
          <span class="text-xs font-mono font-bold text-slate-400">Question ${qState.currentIndex + 1} of ${quiz.questions.length}</span>
        </div>

        <div class="mb-6">
          <p class="text-base font-semibold text-slate-100 leading-relaxed mb-6">${currentQ.prompt}</p>

          <!-- Options -->
          <div class="space-y-3">
            ${currentQ.options.map(opt => `
              <label 
                onclick="app.selectQuizOption('${currentQ.id}', '${opt.id}')"
                class="flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${qState.selectedAnswers[currentQ.id] === opt.id ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg' : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/60'}"
              >
                <input type="radio" name="q_${currentQ.id}" ${qState.selectedAnswers[currentQ.id] === opt.id ? 'checked' : ''} class="w-4 h-4 text-indigo-600 focus:ring-indigo-500" />
                <span class="text-xs sm:text-sm font-medium">${opt.text}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-slate-800">
          <button 
            onclick="app.prevQuizQuestion()" 
            class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold disabled:opacity-40"
            ${qState.currentIndex === 0 ? 'disabled' : ''}
          >
            Previous
          </button>

          ${qState.currentIndex === quiz.questions.length - 1 ? `
            <button onclick="app.submitQuiz('${quizId}')" class="px-6 py-2.5 rounded-xl btn-primary text-xs font-semibold">
              Submit Assessment
            </button>
          ` : `
            <button onclick="app.nextQuizQuestion()" class="px-5 py-2 rounded-xl btn-primary text-xs font-semibold">
              Next Question
            </button>
          `}
        </div>
      </div>
    `;
  }

  selectQuizOption(questionId, optionId) {
    this.quizState.selectedAnswers[questionId] = optionId;
    this.render();
  }

  nextQuizQuestion() {
    this.quizState.currentIndex++;
    this.render();
  }

  prevQuizQuestion() {
    this.quizState.currentIndex--;
    this.render();
  }

  submitQuiz(quizId) {
    const quiz = QUIZZES[quizId];
    let correctCount = 0;
    quiz.questions.forEach(q => {
      const selected = this.quizState.selectedAnswers[q.id];
      const opt = q.options.find(o => o.id === selected);
      if (opt && opt.correct) correctCount++;
    });

    this.quizState.score = Math.round((correctCount / quiz.questions.length) * 100);
    this.quizState.isSubmitted = true;
    this.render();
  }

  resetQuiz(quizId) {
    this.quizState = null;
    this.render();
  }

  /* -------------------------------------------------------------
   * 4. STUDENT HUB & GAMIFIED DASHBOARD
   * ------------------------------------------------------------- */
  renderDashboard() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;

    const enrolledCourses = this.courses.filter(c => c.enrolled);

    container.innerHTML = `
      <!-- User Profile & Stats Ribbon -->
      <div class="card-elevated rounded-3xl p-8 mb-8 relative overflow-hidden">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div class="flex items-center gap-5">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80" alt="Alex Rivera" class="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/20" />
            <div>
              <div class="flex items-center gap-2 mb-1">
                <h2 class="text-xl font-bold text-slate-100">Alex Rivera</h2>
                <span class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase">Pro Learner</span>
              </div>
              <p class="text-xs text-slate-400">Full-Stack AI Specialization • Enrolled in ${enrolledCourses.length} active courses</p>
            </div>
          </div>

          <div class="flex items-center gap-4 flex-wrap">
            <div class="px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span class="text-[11px] text-slate-400 block mb-0.5">Study Streak</span>
              <span class="text-base font-extrabold text-amber-400">🔥 ${this.streakDays} Days</span>
            </div>
            <div class="px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span class="text-[11px] text-slate-400 block mb-0.5">Earned XP</span>
              <span class="text-base font-extrabold text-indigo-400">⚡ ${this.userXP} XP</span>
            </div>
            <div class="px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span class="text-[11px] text-slate-400 block mb-0.5">Certificates</span>
              <span class="text-base font-extrabold text-emerald-400">🏆 1 Issued</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- In Progress Courses -->
        <div class="lg:col-span-8 space-y-6">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold text-slate-100">Enrolled Courses</h3>
            <button onclick="app.switchView('catalog')" class="text-xs text-indigo-400 hover:underline font-semibold">Browse Catalog &rarr;</button>
          </div>

          <div class="space-y-4">
            ${enrolledCourses.map(course => `
              <div class="card-elevated rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white flex-shrink-0">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">${course.category}</span>
                    <h4 class="text-base font-bold text-slate-100 mb-2">${course.title}</h4>
                    <div class="w-48 sm:w-64 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div class="h-full bg-indigo-500 rounded-full" style="width: ${course.progress}%"></div>
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <span class="text-xs font-bold text-indigo-400">${course.progress}%</span>
                  <button onclick="app.launchCourse('${course.id}')" class="px-4 py-2 rounded-xl btn-primary text-xs font-bold">
                    Resume
                  </button>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Weekly Learning Heatmap -->
          <div class="card-elevated rounded-3xl p-6">
            <h4 class="text-sm font-bold text-slate-100 mb-1">Study Consistency Activity</h4>
            <p class="text-xs text-slate-400 mb-4">Minutes practiced over the last 14 days</p>
            
            <div class="grid grid-cols-7 sm:grid-cols-14 gap-2">
              ${[45, 60, 90, 0, 30, 75, 120, 40, 80, 110, 25, 95, 60, 105].map((mins, i) => `
                <div class="flex flex-col items-center gap-1.5">
                  <div class="w-full aspect-square rounded-lg heatmap-cell ${mins > 80 ? 'bg-indigo-500' : mins > 40 ? 'bg-indigo-700' : mins > 0 ? 'bg-indigo-950 border border-indigo-800' : 'bg-slate-900 border border-slate-800'}" title="Day ${i+1}: ${mins} mins"></div>
                  <span class="text-[10px] font-mono text-slate-500">D${i+1}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Side: Certificates & Badges -->
        <div class="lg:col-span-4 space-y-6">
          <div class="card-elevated rounded-3xl p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-base font-bold text-slate-100">Earned Badges</h3>
              <span class="text-xs text-amber-400 font-bold">3 Unlocked</span>
            </div>

            <div class="grid grid-cols-3 gap-3 text-center">
              <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center">
                <span class="text-2xl mb-1">⚡</span>
                <span class="text-[11px] font-bold text-slate-200">7-Day Streak</span>
              </div>
              <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center">
                <span class="text-2xl mb-1">🧠</span>
                <span class="text-[11px] font-bold text-slate-200">Quiz Master</span>
              </div>
              <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center">
                <span class="text-2xl mb-1">🚀</span>
                <span class="text-[11px] font-bold text-slate-200">Fast Finisher</span>
              </div>
            </div>
          </div>

          <!-- Verifiable Certificate Card -->
          <div class="card-elevated rounded-3xl p-6 bg-gradient-to-b from-indigo-950/40 to-slate-900 border border-indigo-500/30">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h4 class="text-base font-bold text-slate-100 mb-1">Full-Stack AI Certificate</h4>
            <p class="text-xs text-slate-400 mb-4">Verified credential issued to Alex Rivera with SHA-256 hash ID.</p>
            <button onclick="app.showCertificateModal()" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>View & Share Certificate</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------
   * 5. INSTRUCTOR STUDIO & COURSE CREATOR
   * ------------------------------------------------------------- */
  renderInstructor() {
    const container = document.getElementById('instructor-content');
    if (!container) return;

    container.innerHTML = `
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-800">
        <div>
          <span class="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase">Instructor Portal</span>
          <h2 class="text-2xl font-bold text-slate-100 mt-1">Creator Studio & Analytics</h2>
        </div>
        <button onclick="app.showCourseCreatorModal()" class="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Course</span>
        </button>
      </div>

      <!-- KPI Stat Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div class="card-elevated rounded-2xl p-5">
          <span class="text-xs text-slate-400 block mb-1">Total Enrolled Students</span>
          <div class="flex items-baseline justify-between">
            <span class="text-2xl font-extrabold text-slate-100">3,160</span>
            <span class="text-xs font-bold text-emerald-400">+14.2% MoM</span>
          </div>
        </div>
        <div class="card-elevated rounded-2xl p-5">
          <span class="text-xs text-slate-400 block mb-1">Net Monthly Revenue</span>
          <div class="flex items-baseline justify-between">
            <span class="text-2xl font-extrabold text-slate-100">$24,850</span>
            <span class="text-xs font-bold text-emerald-400">+8.5%</span>
          </div>
        </div>
        <div class="card-elevated rounded-2xl p-5">
          <span class="text-xs text-slate-400 block mb-1">Average Course Rating</span>
          <div class="flex items-baseline justify-between">
            <span class="text-2xl font-extrabold text-slate-100">4.92 ★</span>
            <span class="text-xs text-slate-400">99.2% positive</span>
          </div>
        </div>
        <div class="card-elevated rounded-2xl p-5">
          <span class="text-xs text-slate-400 block mb-1">Cohort Completion Rate</span>
          <div class="flex items-baseline justify-between">
            <span class="text-2xl font-extrabold text-slate-100">76.4%</span>
            <span class="text-xs font-bold text-indigo-400">Industry top 5%</span>
          </div>
        </div>
      </div>

      <!-- Live Cohort Performance Table -->
      <div class="card-elevated rounded-3xl p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-base font-bold text-slate-100">Recent Student Cohort Progress</h3>
          <span class="text-xs text-slate-400">Real-time telemetry</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400 font-semibold">
                <th class="pb-3 pl-2">Learner</th>
                <th class="pb-3">Course</th>
                <th class="pb-3">Progress</th>
                <th class="pb-3">Quiz Avg</th>
                <th class="pb-3">Last Active</th>
                <th class="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td class="py-3.5 pl-2 font-medium text-slate-100 flex items-center gap-2">
                  <span class="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[10px]">AR</span>
                  Alex Rivera
                </td>
                <td class="py-3.5">Full-Stack AI Engineering</td>
                <td class="py-3.5">
                  <div class="flex items-center gap-2">
                    <div class="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div class="h-full bg-emerald-500 rounded-full" style="width: 65%"></div>
                    </div>
                    <span class="font-mono text-emerald-400 font-bold">65%</span>
                  </div>
                </td>
                <td class="py-3.5 font-semibold text-slate-200">92%</td>
                <td class="py-3.5 text-slate-400">12 mins ago</td>
                <td class="py-3.5 text-right pr-2">
                  <button class="text-indigo-400 hover:underline">Message</button>
                </td>
              </tr>
              <tr>
                <td class="py-3.5 pl-2 font-medium text-slate-100 flex items-center gap-2">
                  <span class="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-[10px]">SK</span>
                  Sophia Kim
                </td>
                <td class="py-3.5">Agency Design Systems</td>
                <td class="py-3.5">
                  <div class="flex items-center gap-2">
                    <div class="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div class="h-full bg-indigo-500 rounded-full" style="width: 40%"></div>
                    </div>
                    <span class="font-mono text-indigo-400 font-bold">40%</span>
                  </div>
                </td>
                <td class="py-3.5 font-semibold text-slate-200">88%</td>
                <td class="py-3.5 text-slate-400">2 hours ago</td>
                <td class="py-3.5 text-right pr-2">
                  <button class="text-indigo-400 hover:underline">Message</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------
   * 6. MODALS: CERTIFICATE & COURSE BUILDER
   * ------------------------------------------------------------- */
  showCertificateModal() {
    this.dom.modalContainer.innerHTML = `
      <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="modal-content card-elevated rounded-3xl max-w-2xl w-full p-8 relative border-2 border-indigo-500/40 bg-slate-900 text-slate-100 shadow-2xl">
          <button onclick="app.closeModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Certificate Aesthetic Frame -->
          <div class="border-4 border-double border-indigo-500/40 rounded-2xl p-8 text-center bg-gradient-to-b from-slate-950 to-slate-900 relative">
            <div class="text-amber-400 font-extrabold text-xs tracking-widest uppercase mb-2">AuraLearn Accredited Certification</div>
            <h2 class="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">Certificate of Specialization</h2>
            <p class="text-xs text-slate-400 mb-6">This credential is proudly presented to</p>
            <div class="text-2xl font-bold text-indigo-400 tracking-wide mb-4 font-serif">Alex Rivera</div>
            <p class="text-xs text-slate-300 max-w-md mx-auto mb-8">
              for successfully mastering and demonstrating professional competency in <strong class="text-white">Full-Stack AI Engineering with Next.js & PyTorch</strong>.
            </p>

            <div class="flex items-center justify-between pt-6 border-t border-slate-800 text-[11px] text-slate-400">
              <div>
                <span class="block font-semibold text-slate-200">Dr. Elena Vance</span>
                <span>Lead Instructor</span>
              </div>
              <div class="text-right font-mono">
                <span class="block font-semibold text-indigo-400">ID: AL-8892-2026</span>
                <span>Verified on Ethereum Ledger</span>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-end gap-3 mt-6">
            <button onclick="app.closeModal()" class="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold">Close</button>
            <button onclick="app.showToast('Certificate PDF downloaded!', 'success'); app.closeModal()" class="px-5 py-2.5 rounded-xl btn-primary text-xs font-semibold">Download PDF</button>
          </div>
        </div>
      </div>
    `;
  }

  showCourseCreatorModal() {
    this.dom.modalContainer.innerHTML = `
      <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="modal-content card-elevated rounded-3xl max-w-xl w-full p-8 relative bg-slate-900 text-slate-100 shadow-2xl">
          <button onclick="app.closeModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h3 class="text-xl font-bold text-slate-100 mb-1">Create New Course</h3>
          <p class="text-xs text-slate-400 mb-6">Publish interactive curriculum directly to the AuraLearn marketplace.</p>

          <form id="create-course-form" onsubmit="app.handleCreateCourse(event)" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-300 mb-1.5">Course Title</label>
              <input id="new-course-title" type="text" required placeholder="e.g. Distributed Consensus in Rust" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500" />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block font-semibold text-slate-300 mb-1.5">Category</label>
                <select id="new-course-category" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500">
                  <option value="AI & Engineering">AI & Machine Learning</option>
                  <option value="Design Systems">Design Systems</option>
                  <option value="DevOps & Cloud">DevOps & Cloud</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold text-slate-300 mb-1.5">Pricing (USD)</label>
                <input id="new-course-price" type="text" value="$79.00" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500" />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-300 mb-1.5">Brief Summary</label>
              <textarea id="new-course-desc" rows="3" required placeholder="Outline key topics, practical projects, and learning objectives..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500"></textarea>
            </div>

            <!-- Curriculum Builder -->
            <div class="border-t border-slate-800 pt-4">
              <h4 class="text-sm font-semibold text-slate-200 mb-2">Curriculum Builder</h4>
              <div id="module-builder" class="space-y-4"></div>
              <button type="button" onclick="app.addModule()" class="mt-2 px-4 py-2 rounded-xl btn-primary text-xs font-semibold">Add Module</button>
            </div>

            <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button type="button" onclick="app.closeModal()" class="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold">Cancel</button>
              <button type="submit" class="px-6 py-2.5 rounded-xl btn-primary text-xs font-semibold">Publish Course</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // ---------- Curriculum Builder Helpers ----------
  addModule() {
    const builder = document.getElementById('module-builder');
    const idx = builder.children.length;
    const moduleDiv = document.createElement('div');
    moduleDiv.className = 'module-block border border-slate-700 rounded-xl p-4 mb-4';
    moduleDiv.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <input type="text" placeholder="Module Title" class="module-title w-3/4 bg-slate-900 border border-slate-600 rounded-md px-2 py-1 text-sm text-slate-100" />
        <button type="button" onclick="app.removeModule(${idx})" class="text-rose-400 hover:text-rose-300">Remove</button>
      </div>
      <div class="lessons-container space-y-2"></div>
      <button type="button" onclick="app.addLesson(${idx})" class="mt-2 px-3 py-1 rounded-md btn-primary text-xs">Add Lesson</button>
    `;
    builder.appendChild(moduleDiv);
  }

  removeModule(idx) {
    const builder = document.getElementById('module-builder');
    if (builder.children[idx]) {
      builder.removeChild(builder.children[idx]);
    }
  }

  addLesson(moduleIdx) {
    const moduleDiv = document.getElementById('module-builder').children[moduleIdx];
    const lessonsContainer = moduleDiv.querySelector('.lessons-container');
    const lessonIdx = lessonsContainer.children.length;
    const lessonDiv = document.createElement('div');
    lessonDiv.className = 'lesson-block flex flex-col border border-slate-600 rounded-md p-2 mb-2';
    lessonDiv.innerHTML = `
      <div class="flex items-center justify-between mb-1">
        <input type="text" placeholder="Lesson Title" class="lesson-title w-2/3 bg-slate-900 border border-slate-600 rounded-md px-2 py-1 text-xs text-slate-100" />
        <select class="lesson-type w-1/3 bg-slate-900 border border-slate-600 rounded-md text-xs text-slate-100">
          <option value="video">Video</option>
          <option value="quiz">Quiz</option>
        </select>
      </div>
      <input type="text" placeholder="Duration (e.g., 05:30)" class="lesson-duration w-1/3 bg-slate-900 border border-slate-600 rounded-md px-2 py-1 text-xs text-slate-100 mb-1" />
      <input type="text" placeholder="Video URL (if video)" class="lesson-video w-full bg-slate-900 border border-slate-600 rounded-md px-2 py-1 text-xs text-slate-100 mb-1" />
      <textarea placeholder="Lesson Summary" class="lesson-summary w-full bg-slate-900 border border-slate-600 rounded-md px-2 py-1 text-xs text-slate-100 mb-1" rows="2"></textarea>
      <button type="button" onclick="app.removeLesson(${moduleIdx}, ${lessonIdx})" class="self-end text-rose-400 hover:text-rose-300 text-xs">Remove Lesson</button>
    `;
    lessonsContainer.appendChild(lessonDiv);
  }

  removeLesson(moduleIdx, lessonIdx) {
    const moduleDiv = document.getElementById('module-builder').children[moduleIdx];
    const lessonsContainer = moduleDiv.querySelector('.lessons-container');
    if (lessonsContainer.children[lessonIdx]) {
      lessonsContainer.removeChild(lessonsContainer.children[lessonIdx]);
    }
  }

  handleCreateCourse(e) {
    e.preventDefault();
    const title = document.getElementById('new-course-title').value.trim();
    const category = document.getElementById('new-course-category').value;
    const price = document.getElementById('new-course-price').value.trim();
    const desc = document.getElementById('new-course-desc').value.trim();

    // Build modules from builder UI
    const modules = [];
    const builder = document.getElementById('module-builder');
    for (let m = 0; m < builder.children.length; m++) {
      const modDiv = builder.children[m];
      const modTitle = modDiv.querySelector('.module-title').value.trim() || `Module ${m+1}`;
      const lessons = [];
      const lessonDivs = modDiv.querySelectorAll('.lesson-block');
      lessonDivs.forEach((lDiv, idx) => {
        const lTitle = lDiv.querySelector('.lesson-title').value.trim() || `Lesson ${idx+1}`;
        const lType = lDiv.querySelector('.lesson-type').value;
        const lDuration = lDiv.querySelector('.lesson-duration').value.trim() || '00:00';
        const lVideo = lDiv.querySelector('.lesson-video').value.trim();
        const lSummary = lDiv.querySelector('.lesson-summary').value.trim();
        const lessonObj = {
          id: `l-${Date.now()}-${Math.random().toString(36).substr(2,5)}`,
          title: lTitle,
          duration: lDuration,
          type: lType,
          completed: false,
          summary: lSummary
        };
        if (lType === 'video') lessonObj.videoSrc = lVideo || '';
        lessons.push(lessonObj);
      });
      modules.push({ id: `mod-${Date.now()}-${m}`, title: modTitle, lessons });
    }

    const newCourse = {
      id: 'course-' + Date.now(),
      title,
      category,
      difficulty: 'Intermediate',
      duration: '10 hours',
      lessonsCount: modules.reduce((sum, m) => sum + m.lessons.length, 0),
      rating: 5.0,
      reviewsCount: 1,
      price,
      badge: 'New',
      color: 'from-indigo-600 to-cyan-600',
      instructor: {
        name: 'Alex Rivera (You)',
        role: 'Verified Instructor',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
      },
      description: desc,
      progress: 0,
      enrolled: false,
      modules
    };

    this.courses.unshift(newCourse);
    this.saveState('auralearn_courses', this.courses);
    this.closeModal();
    this.showToast('Course published to marketplace!', 'success');
    this.switchView('catalog');
  }

  closeModal() {
    this.dom.modalContainer.innerHTML = '';
  }
}

// Instantiate global app
window.addEventListener('DOMContentLoaded', () => {
  window.app = new LMSApp();
});
