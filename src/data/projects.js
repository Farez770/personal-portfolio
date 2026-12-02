export const projects = [
  {
    slug: "fitlog",
    number: "01",
    name: "FitLog",
    category: "Fitness & Workout Tracking",
    status: "Live",
    description:
      "A fitness companion for exploring workouts and organizing personal training plans with a clean, responsive interface.",
    longDescription:
      "FitLog is a workout-focused web experience built to help users explore fitness routines and organize training plans. The project emphasizes clear workout information, responsive layouts, and API-driven content.",
    image: "/images/fit-log.png",
    accent: "#b8f550",
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "REST API"],
    features: [
      "Workout discovery and browsing",
      "Workout detail views",
      "Personal plan interface",
      "Responsive design",
      "API data integration",
    ],
    challenges: [
      {
        title: "Working with API responses",
        detail:
          "Mapping API data into consistent UI states requires checking response shapes and handling loading, empty, and error cases.",
      },
      {
        title: "Responsive information layout",
        detail:
          "Workout details need to remain readable and easy to scan across mobile, tablet, and desktop screens.",
      },
    ],
    improvements: [
      "Add automated tests for important user flows",
      "Improve loading and error states",
      "Add richer workout filtering and search",
    ],
    liveUrl: "https://fit-log-app-25xh.vercel.app/",
    repoUrl: "https://github.com/Farez770/Fit-Log-app.git",
    repoLabel: "Add your client GitHub repository URL",
  },
  {
    slug: "bazardor",
    number: "02",
    name: "BazarDor",
    category: "Market Price Information",
    status: "Live",
    description:
      "A Bengali market-price experience that organizes everyday product information and category-based browsing.",
    longDescription:
      "BazarDor presents market and product information in a Bengali-friendly interface. It focuses on category navigation, readable product details, and a responsive experience for visitors browsing from different devices.",
    image: "/images/bazar-dor.png",
    accent: "#64e6a5",
    stack: ["Next.js", "React", "REST API", "TypeScript", "Tailwind CSS"],
    features: [
      "Product listing and detail pages",
      "Category-based browsing",
      "Bengali-language interface",
      "Responsive layout",
      "API-powered data",
    ],
    challenges: [
      {
        title: "Handling different response shapes",
        detail:
          "List endpoints and detail endpoints can return different data structures, so each page needs to handle its response correctly.",
      },
      {
        title: "Bengali content and readability",
        detail:
          "Product information and prices need clear typography and spacing to remain easy to scan.",
      },
    ],
    improvements: [
      "Add stronger loading and empty states",
      "Improve product search and filters",
      "Add accessibility and interaction tests",
      "Working on Real Api Which is change the Update Day after day",
    ],
    liveUrl: "https://bazar-dor-nextjs-app-ten.vercel.app/",
    repoUrl: "https://github.com/Farez770/bazar-dor-nextjs-app.git",
    repoLabel: "Add your client GitHub repository URL",
  },
  {
    slug: "booknook",
    number: "03",
    name: "BookNook",
    category: "Full-Stack Online Library Platform",
    status: "Live",
    description:
      "A full-stack online library platform for discovering books, managing personal book collections, borrowing books, and tracking returns.",
    longDescription:
      "BookNook is a full-stack online library platform built to make book discovery and collection management easier. Users can explore available books, add and manage their own listings, borrow books, and track borrowed books and return dates. The project combines a responsive Next.js frontend with an Express.js and MongoDB backend, using Better Auth for authentication and JWT for protected API access.",
    image: "/images/book-nook.png",
    accent: "#64e6a5",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
    ],
    features: [
      "Browse books and explore new arrivals",
      "User authentication with email/password and Google login",
      "Add, edit, and delete personal book listings",
      "Borrow available books with stock management",
      "Track borrowed books and return dates",
      "Return borrowed books and update book availability",
      "Protected routes and JWT-secured APIs",
      "Responsive design for mobile, tablet, and desktop",
    ],
    challenges: [
      {
        title: "Authentication and protected API access",
        detail:
          "Integrating Better Auth with the Express.js backend required handling JWT generation, token retrieval, and server-side token verification to protect user-specific operations.",
      },
      {
        title: "Book borrowing and stock management",
        detail:
          "Managing book availability required validating available copies, preventing duplicate borrowing, updating stock quantities, and keeping borrow records synchronized.",
      },
      {
        title: "Frontend and backend integration",
        detail:
          "Connecting the Next.js frontend with the Express.js API required handling asynchronous requests, API responses, authentication headers, and deployment environment variables.",
      },
    ],
    improvements: [
      "Add automated tests for authentication and borrowing workflows",
      "Implement advanced book search, filtering, and pagination",
      "Improve borrowing history and due-date notifications",
      "Add role-based administration for managing the library",
    ],
    liveUrl: "https://book-nook-client-rose.vercel.app/",
    repoUrl: "https://github.com/Farez770/book-nook-client.git",
    serverRepoUrl: "https://github.com/Farez770/book-nook-server.git",
    repoLabel: "https://github.com/Farez770/book-nook-client.git",
  },

  {
    slug: "mentorlagbe",
    number: "04",
    name: "MentorLagbe",
    category: "Full-Stack Tuition & Mentorship Platform",
    status: "Live",
    description:
      "A full-stack tuition and mentorship marketplace where students can discover tutors, explore tuition opportunities, apply for tuition posts, and manage their learning journey.",
    longDescription:
      "MentorLagbe is a full-stack tuition and mentorship platform designed to connect students with qualified tutors. Tutors can create and manage tuition listings, review student applications, and upgrade to Pro subscriptions for additional benefits. Students can browse and filter tuition opportunities, apply for suitable listings, save their favorite tuitions, and track application progress. Administrators can manage users, moderate tuition posts, and monitor platform transactions. The platform combines a responsive Next.js frontend with an Express.js and MongoDB backend, using Better Auth for authentication, JWT for protected API access, ImgBB for image uploads, and Stripe for secure subscription payments.",
    image: "/images/mentor-lagbe.png",
    accent: "#10b981",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
      "ImgBB",
    ],
    features: [
      "Role-based authentication for Students, Tutors, and Admins",
      "Browse approved tuition listings with server-side search and filters",
      "View detailed tuition information and tutor profiles",
      "Apply for tuition opportunities and track application status",
      "Save favorite tuition listings using bookmarks",
      "Create, edit, delete, and manage tuition posts",
      "Tutor dashboard with tuition and applicant statistics",
      "Review and accept or reject student applications",
      "Admin dashboard for managing users and tuition approvals",
      "Stripe Checkout integration for Student and Tutor Pro subscriptions",
      "ImgBB image uploads for profile pictures and tuition banners",
      "Dark and light theme support",
      "Responsive design for mobile, tablet, and desktop",
      "JWT-secured APIs with role-based authorization",
    ],
    challenges: [
      {
        title: "Authentication and role-based authorization",
        detail:
          "Integrating Better Auth with the Express.js backend required synchronizing user sessions, JWT generation, JWKS-based token verification, and role-based middleware to secure student, tutor, and admin operations.",
      },
      {
        title: "Tuition applications and listing management",
        detail:
          "Implementing the tuition workflow required handling tutor ownership, listing approval, application submissions, duplicate application prevention, and application status updates while keeping student and tutor dashboards synchronized.",
      },
      {
        title: "Stripe subscription and payment verification",
        detail:
          "Integrating Stripe Checkout required securely creating payment sessions, verifying successful payments on the server, handling signed webhooks, preventing duplicate payment records, and updating subscription plans only after confirmed payments.",
      },
      {
        title: "Image uploads and frontend-backend integration",
        detail:
          "Connecting ImgBB uploads and the Next.js frontend with the Express.js API required handling file uploads, environment variables, authenticated requests, API errors, and deployment configurations.",
      },
    ],
    improvements: [
      "Add automated tests for authentication, tuition applications, and payment workflows",
      "Implement advanced search suggestions and more flexible tuition filters",
      "Add real-time notifications for application status changes",
      "Improve subscription management with renewal and cancellation options",
      "Introduce tutor ratings and student reviews",
      "Enhance analytics with detailed platform activity reports",
    ],
    liveUrl: "https://mentor-lagbe-client-jade.vercel.app/",
    repoUrl: "https://github.com/Farez770/mentor-lagbe-client.git",
    serverRepoUrl: "https://github.com/Farez770/mentor-lagbe-server.git",
    repoLabel: "https://github.com/Farez770/mentor-lagbe-client.git",
  },
  {
    slug: "taskpad",
    number: "05",
    name: "TaskPad",
    category: "Personal Productivity",
    status: "In development",
    description:
      "A personal task manager planned around secure authentication, task CRUD operations, due dates, and completion status.",
    longDescription:
      "TaskPad is an in-progress task management application. The intended experience includes account authentication, protected task pages, task creation and editing, due dates, completion controls, and confirmation before deletion.",
    image: "/images/taskpad.png",
    accent: "#72dff1",
    stack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Better Auth",
      "daisyUI",
      "React Toastify",
    ],
    features: [
      "Sign-in and sign-up flows",
      "Protected task dashboard",
      "Create, edit, and delete tasks",
      "Due dates and completion status",
      "Feedback with toast notifications",
    ],
    challenges: [
      {
        title: "Authentication and protected routes",
        detail:
          "Only authenticated users should access their task environment, and the server must validate authorization rather than relying only on UI checks.",
      },
      {
        title: "Database configuration and CRUD",
        detail:
          "Environment variables, MongoDB connection setup, and consistent error handling are important for reliable task operations.",
      },
    ],
    improvements: [
      "Finish and deploy the complete application",
      "Add task filtering and sorting",
      "Add tests and improve form validation",
    ],
    liveUrl: "",
    repoUrl: "",
    repoLabel: "On progress",
  },
];
