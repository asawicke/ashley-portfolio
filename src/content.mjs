export const profile = {
  name: 'Ashley Sawicke',
  email: 'asawicke@gmail.com',
  github: 'https://github.com/asawicke',
  linkedin: 'https://www.linkedin.com/in/ashley-sawicke/',
  portrait: 'media/ashley.webp',
  location: 'Ann Arbor, Michigan',
  intro: 'I study computer science and philosophy at the University of Michigan. I build software for everyday decisions, from splitting a travel budget to making sense of stock prices.',
  about: 'At Corning, I worked on tools used by people on the production floor. That experience shaped the question I bring to software projects now: what does someone actually need to do next?',
  interests: 'Outside of engineering, I’m usually running, listening to music, or watching a film. My Spotify project came out of that same curiosity about what I listen to and whose work gets heard.'
};

// Home uses these IDs in this order. Projects shows every entry below.
export const featured = ['carryon', 'quantum-uno', 'stock-summarizer'];

export const projects = [
  {
    id: 'carryon', title: 'CarryOn Spending', context: 'EECS 497 · Team capstone',
    tech: ['React', 'Flask', 'PostgreSQL'], art: 'travel',
    summary: 'A travel budget that answers “How much can I spend today?” while the trip is happening.',
    story: 'A total trip budget is easy to set before you leave. The harder part is deciding whether dinner or a train ticket fits once the trip is underway. Our team built a mobile web app that puts a daily spending view, expense entry, and trip planning in one place.',
    contribution: 'I compared manual entry with receipt scanning for our first release. Typing an amount and category let travelers record a purchase immediately, while scanning would add a review step whenever a receipt was hard to read.',
    links: [['View project code', 'https://github.com/asawicke/carryon-spending']]
  },
  {
    id: 'quantum-uno', title: 'Quantum UNO', context: 'QuantUM · Student project team',
    tech: ['Unity', 'C#'], art: 'cards',
    summary: 'A familiar card game with a new question: what happens when a card can have more than one value?',
    story: 'Our QuantUM team used UNO as a starting point for exploring superposition, entanglement, and quantum gates through play. A familiar deck gave players a way into concepts that usually start with equations.',
    contribution: 'I led the project team and worked on card interactions, animations, and the Unity implementation. The design challenge was showing players when a card’s state could change and what that meant for their next move.',
    image: 'media/quantum.png', alt: 'A Quantum UNO instruction card introduces entangled cards.'
  },
  {
    id: 'stock-summarizer', title: 'Stock Market Data Summarizer', context: 'Michigan Data Science Team · LLM Augmentation',
    tech: ['Python', 'MongoDB', 'OpenAI'], art: 'terminal',
    summary: 'Ask a question in a terminal and read a plain-language summary of recent closing prices.',
    story: 'My teammate and I built a command-line prototype for people learning to read stock data. Enter a question and a ticker, and the program fetches daily prices, selects relevant closing-price records, and asks a language model to summarize them.',
    contribution: 'I documented the path from a question to a summary, including which records the model can see. That distinction matters: a closing price can tell you what changed, but it can’t explain why.',
    links: [['Read the walkthrough', 'https://github.com/asawicke/llm-augmentation/blob/main/README.md']]
  },
  {
    id: 'spotify', title: 'Who gets heard on Spotify?', context: 'Independent project',
    tech: ['Python', 'Spotify Web API'], art: 'sound',
    summary: 'An investigation into artist representation on editorial playlists, using track credits as the starting point.',
    story: 'I wanted to know whose music editorial playlists put in front of listeners. I gathered artist credits from Spotify and used first-name estimates to compare representation across the sampled playlists.',
    contribution: 'In this sample, the tool returned male estimates nearly twice as often as female estimates. Stage names, bands, and the gap between a name and someone’s identity limit what those counts can tell us.',
    links: [['Explore the analysis', 'https://github.com/asawicke/spotify-artist-gender-analysis']]
  },
  {
    id: 'fruit', title: 'Fruit Nutrition App', context: 'Michigan Data Science Team',
    tech: ['TensorFlow', 'Keras', 'OpenCV'], art: 'fruit',
    summary: 'Recognize a fruit from its photo as the first step toward looking up its nutrition information.',
    story: 'Someone holding an unfamiliar fruit may have a camera handy before they know what name to search for. Our team explored image classification as the first step in that lookup.',
    contribution: 'I trained a convolutional neural network and prepared more than 5,000 images. Changing rotation and contrast during preprocessing helped the model recognize fruit photographed under different conditions.',
    image: 'media/fruit.png', alt: 'Fruit Nutrition App project icon.'
  },
  {
    id: 'graph', title: 'Routes and Networks', context: 'University of Michigan · Academic project',
    tech: ['C++', 'Graph algorithms'], art: 'graph',
    summary: 'How does the answer change when you need a connected network versus a round trip?',
    story: 'The same set of locations can describe two different tasks. A canal network has to connect every location with as little construction as possible. A traveling route has to visit each one and return to its starting point.',
    contribution: 'I implemented a minimum spanning tree for the network and compared a fast approximate tour with an exact branch-and-bound search for the route. Working through both made the tradeoff between solution quality and runtime concrete.',
    image: 'media/graph.png', alt: 'A graph with points connected by candidate edges.'
  }
];

export const experience = [
  {org:'Corning Incorporated', role:'IT Control Systems Developer Intern', date:'May–Aug 2026', detail:'Built a SharePoint toolkit for shift supervisors and technicians, removing four or more workflow steps. I also worked on label printing and barcode scanning in the plant’s VB6 applications.'},
  {org:'Cynerge Consulting', role:'Frontend Web Developer Intern', date:'May–Dec 2024', detail:'Built custom WordPress components in PHP, HTML, and CSS, and improved navigation and accessibility on a client website.'},
  {org:'QuantUM', role:'Project Team Leader / Game Developer', date:'Jan 2025–present', detail:'Led a student team building Quantum UNO in Unity, from game rules to card interactions.'},
  {org:'Michigan Data Science Team', role:'Software Developer', date:'Sep 2024–present', detail:'Worked on fruit image classification and a language-model prototype that summarizes market data.'},
  {org:'MRacing Formula SAE', role:'Autonomous Division Software Developer', date:'Sep 2023–Dec 2024', detail:'Worked on sensor fusion and simulated multiple sensor streams using C++ and ROS.'}
];
export const education = {
  school:'University of Michigan, College of Engineering', degree:'BSE in Computer Science', minor:'Minor in Philosophy', date:'Expected May 2027',
  skills:['C++','C','Python','JavaScript','React','SQL','HTML','CSS']
};
