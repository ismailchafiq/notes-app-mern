require("dotenv").config();

const config = require("./config.json");
const mongoose = require("mongoose");
const User = require("./models/user.model");
const Note = require("./models/note.model");

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const { authenticateToken } = require("./utilities");

const app = express();

// =============================
// CONNECT TO MONGODB PROPERLY
// =============================
mongoose
  .connect(config.connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Test Route
app.get("/", (req, res) => {
  res.json({ data: "hello" });
});

// =============================
// CREATE ACCOUNT ROUTE
// =============================
app.post("/create-account", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const isUser = await User.findOne({ email: email });
    if (isUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = new User({
      fullName,
      email,
      password,
    });

    await user.save();

    const accessToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "36000m" }
    );

    return res.status(201).json({
      message: "Account created successfully",
      accessToken,
      user,
      error: false,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// =============================
// LOGIN ROUTE
// =============================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const accessToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "36000m" }
    );
    return res.status(200).json({
      message: "Login successful",
      accessToken,
      user,
      error: false,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// =============================
// GET USER INFO ROUTE
// =============================
app.get("/user/info", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({
      user: { fullName: user.fullName, email: user.email },
      error: false,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// add notes
app.post("/add-note", authenticateToken, async (req, res) => {
  const { title, content, tags } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const note = new Note({
    title,
    content,
    tags: tags || "General",
    userId: req.user.id,
  });

  try {
    await note.save();
    return res.status(201).json({ message: "Note added successfully", note });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});

//edit notes

app.put("/edit-note/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { title, content, tags } = req.body;

  try {
      const note = await Note.findById(id);

      if (!note) {
          return res.status(404).json({ message: "Note not found" });
      }
      if (note.userId !== req.user.id) {
          return res.status(403).json({ message: "Unauthorized" });
      }

      note.title = title || note.title;
      note.content = content || note.content;
      note.tags = tags || note.tags;
      await note.save();
      return res.status(200).json({ message: "Note updated successfully", note });
  } catch (err) {
      console.log(err);
      return res.status(500).json({ message: "Server error" });
  }
});

//get all notes
app.get("/get-all-notes/", authenticateToken, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({
      isPinned: -1,
      createdOn: -1,
    });
    return res
      .status(200)
      .json({ notes, message: "Notes fetched successfully", error: false });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});
// delete notes
app.delete("/delete-note/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (note.userId !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await Note.findByIdAndDelete(id);
    return res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});
// update isPinned status
app.put("/update-note-pinned/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (note.userId !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    note.isPinned = !note.isPinned;
    await note.save();
    return res.status(200).json({ message: "Note pin status updated", note });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});
// search notes
app.get("/search-notes", authenticateToken, async (req, res) => {
  const { query } = req.query;

  try {
    const notes = await Note.find({
      userId: req.user.id,
      $or: [
        { title: { $regex: query, $options: "i" } },
        { content: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } },
      ],
    }).sort({ isPinned: -1, createdOn: -1 });

    return res
      .status(200)
      .json({ notes, message: "Search completed successfully", error: false });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});
app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
module.exports = app;
