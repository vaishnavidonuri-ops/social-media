require('dotenv').config();
const express = require('express');
const app = express();
const { sequelize } = require('./models');
const cors = require("cors");
const path = require('path');

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  })
);

app.use(express.json());

// 🔹 Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const userRoutes = require('./routes/user');
const postRoutes = require('./routes/post.routes');
const likeRoutes = require('./routes/like.routes');
const commentRoutes = require('./routes/comment.routes');
const followerRoutes = require('./routes/follower.routes');
const chatRoutes = require('./routes/chat.routes');

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/followers', followerRoutes);
app.use('/api/chats', chatRoutes);

app.get('/', (req, res) => {
  res.send('Instagram backend running');
});

sequelize.sync().then(() => {
  app.listen(process.env.PORT, () => {
    console.log('Server running on http://localhost:' + process.env.PORT);
  });
});

