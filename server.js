import express from "express";
import posts from "./routes/posts.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";

const app = express();
const PORT = process.env.PORT || 5005;

// Body parser middleware
app.use(express.json()); // For raw body input
app.use(express.urlencoded({ extended: false })); // For url encoded form body inputs

// Uses the logger in whole app. (I used it on only posts routes.
// I could actually use it in routes/posts.js too with router.use())
// app.use(logger);

// Routes (Also a middleware)
app.use("/api/posts", logger, posts);

// Error for no real paths.
app.use(notFound);

// Error handler.
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
