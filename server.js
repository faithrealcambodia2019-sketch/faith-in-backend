const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- MOCK DATABASES ---
// We now store users here!
let usersDB = [
  { 
    id: 1, 
    name: "Chet Hun", 
    email: "chet@test.com", 
    password: "password123", // In a real production app, NEVER store plain passwords. You would hash them using bcrypt.
    headline: "CONTENT CREATOR • MINISTRY LEAD • SOCIAL MEDIA SPECIALIST", 
    avatar: "https://hunchet.blog/wp-content/uploads/2026/04/Untitled-design-1-1.png",
    connectionsCount: "54K"
  }
];

let jobsDB = [
  { id: 1, title: "Youth Pastor", org: "Grace Community Church", location: "Phnom Penh, Cambodia", type: "Full-time", posted: "2 days ago", logo: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=100&auto=format&fit=crop" },
  { id: 2, title: "Digital Media Manager", org: "All Nations Church", location: "Remote", type: "Part-time", posted: "5 hours ago", logo: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=100&auto=format&fit=crop" }
];

let postsDB = [
  { id: 1, author: "Sarah Jenkins", headline: "Worship Leader", avatar: "https://i.pravatar.cc/150?img=60", time: "2 hours ago", content: "Thank God for the leading at church last Sunday. The Holy Spirit was truly present! 🙏✨", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=800&auto=format&fit=crop", likes: 245, comments: 42, isLiked: false, isOwn: false },
  { id: 2, author: "David Chen", headline: "Theology Student", avatar: "https://i.pravatar.cc/150?img=32", time: "5 hours ago", content: "Studying Early Church History makes me understand the roots of our faith better. Any book recommendations?", image: null, likes: 189, comments: 56, isLiked: false, isOwn: false }
];

// --- AUTHENTICATION ENDPOINTS ---

// Register
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (usersDB.find(u => u.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    headline: "New Member",
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
    connectionsCount: "0"
  };
  
  usersDB.push(newUser);
  
  // Don't send the password back to the frontend
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json(userWithoutPassword);
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = usersDB.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } else {
    res.status(401).json({ error: "Invalid email or password" });
  }
});


// --- APP DATA ENDPOINTS ---
app.get('/api/posts', (req, res) => {
  res.json(postsDB);
});

app.post('/api/posts', (req, res) => {
  const { content, user } = req.body; // Now we expect the frontend to tell us WHO is posting
  const newPost = {
    id: Date.now(),
    author: user.name,
    headline: user.headline,
    avatar: user.avatar,
    time: "Just now",
    content: content,
    image: null,
    likes: 0,
    comments: 0,
    isLiked: false,
    isOwn: true // For the frontend logic
  };
  postsDB.unshift(newPost);
  res.status(201).json(newPost);
});

app.post('/api/posts/:id/like', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = postsDB.find(p => p.id === postId);
  if (post) {
    post.isLiked = !post.isLiked;
    post.isLiked ? post.likes++ : post.likes--;
    res.json(post);
  } else {
    res.status(404).json({ error: "Post not found" });
  }
});

app.get('/api/jobs', (req, res) => {
  res.json(jobsDB);
});

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running! Open your browser to http://localhost:${PORT}`);
});