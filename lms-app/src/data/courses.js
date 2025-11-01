export const courses = [
  {
    id: 'intro-to-react',
    title: 'Introduction to React',
    instructor: 'Lena Rivera',
    category: 'Frontend Development',
    progress: 72,
    coverColor: '#4f46e5',
    nextLesson: 'State and Props Deep Dive',
    description:
      'Learn the fundamentals of React, including components, state management, hooks, and best practices for building modern user interfaces.',
    modules: [
      { id: 'm1', title: 'Getting Started with JSX', duration: '18m' },
      { id: 'm2', title: 'Thinking in Components', duration: '22m' },
      { id: 'm3', title: 'Managing State Effectively', duration: '25m' },
      { id: 'm4', title: 'Routing and Navigation', duration: '30m' }
    ],
    assignments: [
      {
        id: 'a1',
        title: 'Build a Reusable Button Component',
        dueDate: '2024-08-18',
        status: 'Pending'
      },
      {
        id: 'a2',
        title: 'Create a Multi-Page App with Routing',
        dueDate: '2024-08-25',
        status: 'Complete'
      }
    ]
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization with D3.js',
    instructor: 'Haruto Tanaka',
    category: 'Data Science',
    progress: 45,
    coverColor: '#0f766e',
    nextLesson: 'Animating SVG Elements',
    description:
      'Transform complex datasets into engaging visual stories using D3.js. Cover scales, transitions, and building reusable chart components.',
    modules: [
      { id: 'm1', title: 'Working with SVGs', duration: '20m' },
      { id: 'm2', title: 'Understanding D3 Scales', duration: '24m' },
      { id: 'm3', title: 'Transitions and Animations', duration: '27m' }
    ],
    assignments: [
      {
        id: 'a3',
        title: 'Create a Responsive Bar Chart',
        dueDate: '2024-08-19',
        status: 'Pending'
      }
    ]
  },
  {
    id: 'product-management',
    title: 'Product Management Essentials',
    instructor: 'Priya Kapoor',
    category: 'Business & Strategy',
    progress: 88,
    coverColor: '#db2777',
    nextLesson: 'Stakeholder Alignment Workshop',
    description:
      'Master product discovery, roadmap planning, stakeholder alignment, and metrics-driven decision making with practical templates and case studies.',
    modules: [
      { id: 'm1', title: 'Understanding Customer Needs', duration: '16m' },
      { id: 'm2', title: 'Crafting a Product Vision', duration: '19m' },
      { id: 'm3', title: 'Prioritization Frameworks', duration: '23m' },
      { id: 'm4', title: 'Measuring Product Success', duration: '21m' }
    ],
    assignments: [
      {
        id: 'a4',
        title: 'Draft a Product Requirement Document',
        dueDate: '2024-08-15',
        status: 'Overdue'
      }
    ]
  }
]

export const announcements = [
  {
    id: 'n1',
    title: 'Live Q&A with React Team',
    body: 'Join the live session this Thursday at 2PM EST to ask anything about React 19 and Server Components.'
  },
  {
    id: 'n2',
    title: 'New: Certification Badges',
    body: 'Complete all core assessments in a track to unlock shareable certification badges on your profile.'
  }
]

export const upcomingEvents = [
  {
    id: 'e1',
    title: 'React Capstone Showcase',
    date: 'Aug 20',
    type: 'Workshop'
  },
  {
    id: 'e2',
    title: 'Intro to Data Storytelling',
    date: 'Aug 23',
    type: 'Live Class'
  },
  {
    id: 'e3',
    title: 'Product Sense Interview Prep',
    date: 'Aug 27',
    type: 'Mentor Session'
  }
]

export const user = {
  name: 'Jordan Williams',
  avatarUrl: 'https://i.pravatar.cc/100?img=12',
  role: 'Product Designer',
  achievements: [
    { id: 'ach1', label: 'Streak 14 days' },
    { id: 'ach2', label: 'Top 5% UI Track' }
  ]
}

export const primaryNav = [
  { label: 'Dashboard', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Assignments', to: '/assignments' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'Profile', to: '/profile' }
]

export const quickStats = [
  { id: 'qs1', label: 'Active Courses', value: 5 },
  { id: 'qs2', label: 'Assignments Due', value: 3 },
  { id: 'qs3', label: 'Learning Hours This Week', value: 7.5 }
]
