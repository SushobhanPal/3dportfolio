import { Project, Achievement, Skill, PersonalInfo, Experience } from './types';

export const personalInfo: PersonalInfo = {
  name: 'Sushobhan Pal',
  role: 'CSE (AI & ML) Undergraduate | CGPA 9.56',
  email: '24cseaiml022.sushobhanpal@giet.edu',
  linkedin: 'https://www.linkedin.com/in/sushobhan-pal-970a35317/',
  cgpa: '9.56',
  about: 'Passionate AI & ML engineering student with expertise in Machine Learning, CNNs, ANN, and NLP. Proven track record of success in hackathons and technical competitions, with leadership experience as Co-lead of GDG-AIML and Technical Co-Head of Data Science Club.'
};

export const projects: Project[] = [
  {
    id: 'croplysis',
    title: 'Croplysis',
    description: 'Performed cleaning, analyzing, visualizing and finding key insights about crops and agricultural techniques that can lead to significant yield improvement. Used Python libraries Matplotlib, Seaborn, NumPy and Pandas in this process and developed predicting model using DL and Logistic Regression.',
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Matplotlib', 'Seaborn', 'NumPy', 'Pandas', 'Deep Learning', 'Logistic Regression'],
    category: 'Data Science',
    featured: true,
  },
  {
    id: 'truthscope',
    title: 'TruthScope',
    description: 'Built multiple personalized ML/NLP models for detecting misinformation, scams and deepfakes. Used TF-IDF vectorizer, Computer Vision, ANN and CNN based models for development of the project.',
    technologies: ['Python', 'NLP', 'Machine Learning', 'TF-IDF', 'Computer Vision', 'ANN', 'CNN', 'TensorFlow', 'Keras'],
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'insidefashion',
    title: 'InsideFashion',
    description: 'Designed a platform for finding your correct size, interests, trends, try-ons and sustainable production of clothes. Used Computer vision, Multiple Regression model, Prophet model.',
    technologies: ['Python', 'Computer Vision', 'Regression Analysis', 'Prophet', 'TensorFlow', 'OpenCV'],
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'threatintel',
    title: 'ThreatIntel',
    description: 'Worked as a team to build a blockchain architecture-based IR sharing platform for cybersecurity and threat analysis. My role was to develop models to detect different types of cybersecurity attacks.',
    technologies: ['Python', 'Blockchain', 'Cybersecurity', 'Threat Analysis', 'Machine Learning', 'Web3'],
    category: 'Blockchain',
    featured: false,
  }
];

export const achievements: Achievement[] = [
  {
    id: 'shrujanathon',
    title: 'Winner - Shrujanathon',
    description: 'Secured first position in the prestigious university-level Shrujanathon hackathon.',
    date: '2024',
    type: 'Hackathon',
  },
  {
    id: 'hackinovation-1',
    title: 'Runners-up - Hackinovation 1.0',
    description: 'Achieved second position in the university-level Hackinovation 1.0 hackathon.',
    date: '2023',
    type: 'Hackathon',
  },
  {
    id: 'hackinovation-2',
    title: 'Runners-up - Hackinovation 2.0',
    description: 'Achieved second position in the university-level Hackinovation 2.0 hackathon.',
    date: '2024',
    type: 'Hackathon',
  },
  {
    id: 'suravi-debate',
    title: 'State-level Winner - Suravi Debate Competition',
    description: 'Won state-level Suravi debate competition, demonstrating excellent public speaking and presentation skills.',
    date: '2022',
    type: 'Competition',
  }
];

export const skills: Skill[] = [
  // Programming Languages & Fundamentals
  { id: 'java', name: 'Java', category: 'Programming', level: 85, color: '#ed8b00' },
  { id: 'python', name: 'Python', category: 'Programming', level: 90, color: '#3776ab' },
  { id: 'c', name: 'C', category: 'Programming', level: 80, color: '#00599c' },
  { id: 'dsa', name: 'DSA (Data Structures & Algorithms)', category: 'Programming', level: 85, color: '#2196f3' },
  
  // AI/ML
  { id: 'machine-learning', name: 'Machine Learning', category: 'AI/ML', level: 90, color: '#ff6f00' },
  { id: 'cnn', name: 'CNNs (Convolutional Neural Networks)', category: 'AI/ML', level: 85, color: '#ee4c2c' },
  { id: 'ann', name: 'ANN (Artificial Neural Networks)', category: 'AI/ML', level: 85, color: '#f7931e' },
  { id: 'nlp', name: 'NLP (Natural Language Processing)', category: 'AI/ML', level: 80, color: '#2d8cff' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'AI/ML', level: 90, color: '#ff6f00' },
  { id: 'keras', name: 'Keras', category: 'AI/ML', level: 85, color: '#ffcc02' },
  { id: 'scikit-learn', name: 'Scikit-learn', category: 'AI/ML', level: 85, color: '#f7931e' },
  
  // Data Science
  { id: 'powerbi', name: 'PowerBI', category: 'Data Science', level: 80, color: '#f2c811' },
  { id: 'data-analysis', name: 'Data Analysis', category: 'Data Science', level: 85, color: '#0078d4' },
  { id: 'data-cleaning', name: 'Data Cleaning', category: 'Data Science', level: 85, color: '#00b7c2' },
  { id: 'data-preprocessing', name: 'Data Preprocessing', category: 'Data Science', level: 85, color: '#004e89' },
  { id: 'data-visualization', name: 'Data Visualization', category: 'Data Science', level: 80, color: '#60a5fa' },
  
  // Tools & Development
  { id: 'git', name: 'Git', category: 'Tools', level: 90, color: '#f05133' },
  { id: 'github', name: 'GitHub', category: 'Tools', level: 90, color: '#181717' },
  { id: 'jupyter', name: 'Jupyter', category: 'Tools', level: 85, color: '#f37626' },
  { id: 'vscode', name: 'VS Code', category: 'Tools', level: 90, color: '#007acc' },
  
  // Soft Skills
  { id: 'public-speaking', name: 'Public Speaking', category: 'Soft Skills', level: 85, color: '#8b5cf6' },
  { id: 'presentation', name: 'Presentation', category: 'Soft Skills', level: 85, color: '#a78bfa' },
  { id: 'team-collaboration', name: 'Team Collaboration', category: 'Soft Skills', level: 90, color: '#22c55e' },
];

export const experiences: Experience[] = [
  {
    id: 'gdg-lead',
    title: 'Co-lead GDG-AIML',
    organization: 'Google Developer Groups',
    period: '2023 - Present',
    description: 'Leading the AI & ML chapter of Google Developer Groups, organizing workshops, and mentoring students in AI technologies.',
    type: 'Leadership',
  },
  {
    id: 'data-science-lead',
    title: 'Technical Co-Head',
    organization: 'Data Science Club',
    period: '2022 - 2024',
    description: 'Managing technical operations of the Data Science Club, organizing competitions, and conducting training sessions.',
    type: 'Technical',
  }
];

export const contactInfo = {
  email: '24cseaiml022.sushobhanpal@giet.edu',
  linkedin: 'https://www.linkedin.com/in/sushobhan-pal-970a35317/',
  github: 'https://github.com/sushobhan-pal',
  location: 'Odisha, India',
};
