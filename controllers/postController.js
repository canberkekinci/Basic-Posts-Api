let posts = [
  { id: 1, title: "Post One" },
  { id: 2, title: "Post Two" },
  { id: 3, title: "Post Three" },
];

// @desc    Get all posts
// @route   GET /api/posts
const getPosts = (req, res) => {
  const limit = parseInt(req.query.limit);
  if (!isNaN(limit) && limit > 0) {
    const limitedPosts = posts.slice(0, limit);
    res.status(200).json(limitedPosts);
  } else {
    res.status(200).json(posts);
  }
};

// @desc    Get a post
// @route   GET /api/posts/:id
const getPost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (post) {
    res.status(200).json(post);
  } else {
    const error = new Error("Post not found.");
    error.status = 404;
    next(error);
  }
};

// @desc    Create new post
// @route   POST /api/posts
const createPost = (req, res, next) => {
  const newId = Math.floor(Math.random() * 100000);
  const newTitle = req.body.title;
  const newPost = { id: newId, title: newTitle };
  if (newPost.title) {
    posts.push(newPost);
    res.status(201).json(newPost);
  } else {
    const error = new Error("Title should be entered.");
    error.status = 400;
    next(error);
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
const updatePost = (req, res, next) => {
  const post = posts.find((post) => post.id === parseInt(req.params.id));
  if (post) {
    if (req.body.title) {
      post.title = req.body.title;
      res.status(200).json(post);
    } else {
      const error = new Error("Title should be entered.");
      error.status = 400;
      next(error);
    }
  } else {
    const error = new Error("Post not found.");
    error.status = 404;
    next(error);
  }
};

// @desc    Delete a post
// @route   /api/posts/:id
const deletePost = (req, res, next) => {
  const postIndex = posts.findIndex(
    (post) => post.id === parseInt(req.params.id)
  );
  if (postIndex === -1) {
    const error = new Error("Post not found.");
    error.status = 404;
    next(error);
  } else {
    posts.splice(postIndex, 1);
    res.status(204).send();
  }
};

export { getPosts, getPost, createPost, updatePost, deletePost };
