// Mock data for the course management system

export const initialUsers = [
  {
    id: '1',
    email: 'educator@example.com',
    password: 'password123',
    name: 'John Smith',
    role: 'educator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  {
    id: '2',
    email: 'student@example.com',
    password: 'password123',
    name: 'Jane Doe',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane'
  }
];

export const initialCourses = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React including components, props, state, and hooks.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    instructorId: '1',
    instructorName: 'John Smith',
    category: 'Web Development',
    duration: '8 weeks',
    level: 'Beginner',
    enrolledStudents: ['2'],
    lessons: [
      {
        id: '1-1',
        title: 'Getting Started with React',
        content: 'React is a JavaScript library for building user interfaces. In this lesson, we will cover the basics of React and set up our development environment.',
        videoUrl: 'https://example.com/video1',
        duration: '15 min',
        order: 1
      },
      {
        id: '1-2',
        title: 'Components and Props',
        content: 'Components are the building blocks of React applications. Learn how to create and use components with props to pass data.',
        videoUrl: 'https://example.com/video2',
        duration: '20 min',
        order: 2
      },
      {
        id: '1-3',
        title: 'State and Hooks',
        content: 'State allows components to manage data that changes over time. Learn about useState and other essential hooks.',
        videoUrl: 'https://example.com/video3',
        duration: '25 min',
        order: 3
      }
    ],
    assignments: [
      {
        id: '1-a1',
        title: 'Build a Counter Component',
        description: 'Create a counter component that increments and decrements a value. Use useState hook.',
        dueDate: '2024-03-15',
        maxPoints: 100,
        submissions: [
          {
            id: '1-a1-s1',
            studentId: '2',
            studentName: 'Jane Doe',
            content: 'Here is my counter component implementation...',
            submittedAt: '2024-03-10',
            grade: 95,
            feedback: 'Excellent work! Great use of useState.'
          }
        ]
      }
    ],
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts including closures, prototypes, async/await, and design patterns.',
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop',
    instructorId: '1',
    instructorName: 'John Smith',
    category: 'Programming',
    duration: '10 weeks',
    level: 'Advanced',
    enrolledStudents: ['2'],
    lessons: [
      {
        id: '2-1',
        title: 'Closures Explained',
        content: 'Closures are a fundamental concept in JavaScript. Learn how they work and when to use them.',
        videoUrl: 'https://example.com/video4',
        duration: '20 min',
        order: 1
      },
      {
        id: '2-2',
        title: 'Async/Await Deep Dive',
        content: 'Master asynchronous JavaScript with async/await syntax and Promise handling.',
        videoUrl: 'https://example.com/video5',
        duration: '30 min',
        order: 2
      }
    ],
    assignments: [
      {
        id: '2-a1',
        title: 'Build a Promise-based API',
        description: 'Create a simple API wrapper using Promises and async/await.',
        dueDate: '2024-04-01',
        maxPoints: 100,
        submissions: []
      }
    ],
    createdAt: '2024-02-01'
  },
  {
    id: '3',
    title: 'CSS Mastery',
    description: 'Learn modern CSS including Flexbox, Grid, animations, and responsive design techniques.',
    thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=250&fit=crop',
    instructorId: '1',
    instructorName: 'John Smith',
    category: 'Web Design',
    duration: '6 weeks',
    level: 'Intermediate',
    enrolledStudents: [],
    lessons: [
      {
        id: '3-1',
        title: 'CSS Fundamentals Review',
        content: 'A quick refresher on CSS basics including selectors, properties, and the box model.',
        videoUrl: 'https://example.com/video6',
        duration: '15 min',
        order: 1
      },
      {
        id: '3-2',
        title: 'Flexbox Layout',
        content: 'Master Flexbox for one-dimensional layouts. Learn flex container and item properties.',
        videoUrl: 'https://example.com/video7',
        duration: '25 min',
        order: 2
      },
      {
        id: '3-3',
        title: 'CSS Grid',
        content: 'Learn CSS Grid for two-dimensional layouts and complex page structures.',
        videoUrl: 'https://example.com/video8',
        duration: '30 min',
        order: 3
      }
    ],
    assignments: [],
    createdAt: '2024-02-15'
  }
];

export const initialEnrollments = [
  {
    userId: '2',
    courseId: '1',
    progress: 66,
    completedLessons: ['1-1', '1-2'],
    enrolledAt: '2024-01-20'
  },
  {
    userId: '2',
    courseId: '2',
    progress: 50,
    completedLessons: ['2-1'],
    enrolledAt: '2024-02-05'
  }
];

export const categories = [
  'Web Development',
  'Programming',
  'Web Design',
  'Data Science',
  'Mobile Development',
  'DevOps',
  'Cloud Computing'
];

export const levels = ['Beginner', 'Intermediate', 'Advanced'];
