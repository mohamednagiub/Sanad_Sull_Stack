const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const posts = await Post.find(filter)
      .populate('author', 'name profileImage role')
      .populate('comments.user', 'name profileImage')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { content, tag, category, image } = req.body;
    const post = new Post({
      author: req.user.id,
      content,
      tag,
      category,
      image
    });
    await post.save();
    const populatedPost = await post.populate('author', 'name profileImage role');
    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const index = post.likes.indexOf(req.user.id);
    if (index === -1) {
      post.likes.push(req.user.id);
    } else {
      post.likes.splice(index, 1);
    }
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ user: req.user.id, text });
    await post.save();
    
    const updatedPost = await Post.findById(req.params.id)
      .populate('author', 'name profileImage role')
      .populate('comments.user', 'name profileImage');
      
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
