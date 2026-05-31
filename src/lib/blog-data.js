// Shared blog data - no TypeScript, no duplicate entries

export const blogPosts = [
  {
    slug: 'get-the-exercise-limited-mobility',
    title: 'Get the Exercise Limited Mobility',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since.',
    image: '/images/blog/1.jpg',
    date: 'December 17, 2021',
    author: 'admin',
    comments: 2,
    category: 'Healthcare'
  },
  {
    slug: 'transfusion-strategy-heart-surgery',
    title: 'Transfusion strategy and heart surgery',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/blog/2.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 1,
    category: 'Treatment'
  },
  {
    slug: 'latest-equipment-heart-treatment',
    title: 'Latest Equipment for the Heart Treatment',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/blog/3.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Healthcare'
  },
  {
    slug: 'future-blood-pressure-monitoring',
    title: 'What is Future of Blood Pressure Monitoring?',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/4.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Cardiac'
  },
  {
    slug: 'goals-setting-people-heart-healthy',
    title: 'Goals Setting the people Heart is Healthy',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/5.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Health'
  },
  {
    slug: 'examination-kids-special-offers',
    title: 'For Examination of kids get Special offers',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/6.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Healthcare'
  },
  {
    slug: 'heart-failure-treatment-high-blood-pressure',
    title: 'Heart Failure Treatment: High Blood Pressure',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/7.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Treatment'
  },
  {
    slug: 'hard-content-decide-ourselves-intently',
    title: 'Hard content we decide ourselves a intently',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/8.jpg',
    date: 'December 5, 2021',
    author: 'admin',
    comments: 0,
    category: 'Health'
  },
  {
    slug: 'is-running-really-good-for-heart',
    title: 'Is Running Really Good for the Heart?',
    excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: '/images/blog/9.jpg',
    date: 'October 18, 2021',
    author: 'admin',
    comments: 0,
    category: 'Cardiac'
  }
]

export const categories = ['Announcements', 'Assistance', 'Discounts', 'Healthcare', 'Treatment', 'Uncategorized']

export const tags = ['Adventures', 'Cardiac', 'Care', 'Doctors', 'Health', 'Hospital']

export function getPostBySlug(slug) {
  return blogPosts.find(post => post.slug === slug) || blogPosts[0]
}