// Define all posts
const posts = [
  {
    id: 1,
    title: "Welcome to My Blog",
    date: "October 30, 2025",
    image: "ai1.png",
    description: "An introduction to what this blog is about and what to expect.",
    content: `
      <p>Welcome to my blog! This is where I share my thoughts, learnings, and reflections.</p>
      <p>Every article is written to offer something meaningful — whether it’s a lesson, perspective, or story.</p>
      <img src="ai1.png" alt="blog intro image">
      <p>Thanks for visiting — I hope you find something valuable here.</p>
    `
  },
  {
    id: 2,
    title: "Learning Git and GitHub",
    date: "October 25, 2025",
    image: "ai2.png",
    description: "A simple guide to understanding Git and GitHub for beginners.",
    content: `
      <p>When I first learned Git, it felt intimidating. But once I realized it’s just like “Save Game” for code — everything clicked!</p>
      <p>Git lets you track your code changes locally, while GitHub helps you share and collaborate with others online.</p>
      <img src="ai2.png" alt="Git and GitHub Image">
      <p>Whether you're building solo projects or contributing to open source, Git is an essential skill that makes your workflow cleaner and safer.</p>
    `
  },
  {
    id: 3,
    title: "Why I Love Building Projects",
    date: "October 22, 2025",
    image: "ai3.png",
    description: "Projects teach more than theory ever can — here’s why I believe in learning by doing.",
    content: `
      <p>Projects give life to knowledge. Every time you build something new, you understand concepts in a deeper, practical way.</p>
      <img src="ai3.png" alt="Building projects image">
      <p>So stop waiting for the perfect idea — start with curiosity, and let the journey teach you more than the destination.</p>
    `
  },
  {
    id: 4,
    title: "L&D for All: How Every Role Contributes to a Culture of Learning",
    date: "October 31, 2025",
    image: "ldforall.png",
    description: "How organizations can build a culture of learning where every individual plays a role in growth.",
    content: `
      <h2>Introduction</h2>
      <p>In organizations today, learning isn't a department—it's a culture to be cultivated. True learning flows through every conversation, project, and decision.</p>
      <p>The question isn't whether your L&D team designs good programs, but whether learning has become the way your people work, grow, and solve problems together.</p>

      <h2>Why Learning Culture is Everyone's Responsibility</h2>
      <p>70% of employee learning happens on the job, with only 10% from formal training. Real learning happens in conversations, collaborations, and daily problem-solving.</p>
      <p>Even the best L&D strategy fails if managers don’t enable learning, leaders don’t model curiosity, or employees don’t share what they learn.</p>

      <blockquote>“Learning remains siloed as a function rather than embedded as a culture.”</blockquote>

      <h2>The Five Roles That Shape Learning Culture</h2>
      <h3>1. Leadership: Model Curiosity Before Demanding Growth</h3>
      <p>Leaders who openly share what they’re learning give permission for others to do the same. Transparency about personal growth makes learning aspirational.</p>

      <h3>2. Managers: Create Conditions Where Learning Can Breathe</h3>
      <p>Managers must make learning part of goal setting and review. A great practice: hold ‘learning retrospectives’ after projects to discuss lessons learned.</p>

      <h3>3. L&D Professionals: Curate the Ecosystem, Don’t Control It</h3>
      <p>Modern L&D focuses on creating learning journeys — measuring not completion, but how many share what they learned.</p>

      <h3>4. HR & IT: Build Infrastructure That Enables Learning</h3>
      <p>HR fosters safety and agility; IT integrates learning into the flow of work. Learning that interrupts work gets ignored, learning in-flow gets adopted.</p>

      <h3>5. Every Employee: Own Your Growth, Share Your Knowledge</h3>
      <p>When employees share insights or run peer-learning sessions, knowledge multiplies. Simple “learning nudges” in meetings normalize growth.</p>

      <h2>Turning Theory into Practice</h2>
      <ul>
        <li>Dedicate 10% of time to learning.</li>
        <li>Launch peer learning programs.</li>
        <li>Celebrate learning wins publicly.</li>
        <li>Host “failure forums” to learn from mistakes.</li>
      </ul>

      <h2>The Real Work Begins Now</h2>
      <p>Learning culture thrives when it becomes invisible — not separate from work, but how work gets done. Growth is everyone’s responsibility.</p>

      <img src="ldforall.png" alt="L&D Culture Image">
    `
  }
];

// Render posts on homepage
function renderPosts() {
  const postsContainer = document.getElementById("posts");
  postsContainer.innerHTML = posts.map(post => `
    <div class="card">
      <img src="${post.image}" alt="${post.title}">
      <h2>${post.title}</h2>
      <small>${post.date}</small>
      <p>${post.description}</p>
      <a href="post.html" class="read-more" onclick="savePost(${post.id})">Read More →</a>
    </div>
  `).join('');
}

// Save post ID
function savePost(id) {
  localStorage.setItem('selectedPost', id);
}

// Homepage
if (document.getElementById("posts")) {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderPosts();
}

// Post page
if (document.getElementById("post-container")) {
  const id = localStorage.getItem('selectedPost');
  const post = posts.find(p => p.id == id);
  if (post) {
    document.getElementById("post-container").innerHTML = `
      <div class="post-container">
        <img src="${post.image}" alt="${post.title}">
        <h1>${post.title}</h1>
        <small>${post.date}</small>
        <div class="post-content">${post.content}</div>
        <a href="index.html" class="back-btn">← Back to Home</a>
      </div>
    `;
  }
}
