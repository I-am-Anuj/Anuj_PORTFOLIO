export interface Project {
  id: string
  index: string
  category: string
  title: string
  description: string
  stack: string[]
  github?: string
  live?: string
}

export const projects: Project[] = [
  {
    id: 'civix',
    index: '01',
    category: 'Full-stack Platform',
    title: 'Civix — Community Resource Sharing',
    description:
      'A full-stack neighborhood resource-sharing platform for securely lending and borrowing tools within local communities.',
    stack: ['React', 'Tailwind CSS', 'Java', 'Spring Boot', 'MySQL', 'Docker', 'REST APIs'],
    live: 'https://civix.rent',
  },
  {
    id: 'movie-recommendation',
    index: '02',
    category: 'Machine Learning',
    title: 'Movie Recommendation System',
    description:
      'A machine learning-based recommendation system that analyzes movie data to generate personalized recommendations through an interactive interface.',
    stack: ['Python', 'Machine Learning', 'Streamlit'],
    github: 'https://github.com/I-am-Anuj/movies-recommender-system',
    live: 'https://xscreensense.streamlit.app/',
  },
  {
    id: 'vidlify',
    index: '03',
    category: 'API Integration',
    title: 'Vidlify — YouTube Tools',
    description:
      'A Spring Boot web application that integrates the YouTube Data API to search videos, retrieve metadata, generate thumbnail previews, and work with video tags.',
    stack: ['Java', 'Spring Boot', 'WebClient', 'REST APIs'],
    github: 'https://github.com/I-am-Anuj/Vidlify',
  },
  {
    id: 'spring-boot-blog',
    index: '04',
    category: 'Full-stack Application',
    title: 'Spring Boot Blog Application',
    description:
      'A full-stack blogging platform with user authentication, CRUD operations, persistent data storage, and a server-rendered interface.',
    stack: ['Java', 'Spring Boot', 'JPA/Hibernate', 'MySQL', 'Thymeleaf'],
    github: 'https://github.com/I-am-Anuj/spring-boot-blog-app',
  },
  {
    id: 'live-chat',
    index: '05',
    category: 'Real-time Communication',
    title: 'Live Chat Application',
    description:
      'A real-time messaging application using WebSockets to enable persistent connections and instant message delivery between users.',
    stack: ['Java', 'Spring Boot', 'WebSocket', 'STOMP', 'SockJS'],
    github: 'https://github.com/I-am-Anuj/Live-Chat-Application',
  },
]
