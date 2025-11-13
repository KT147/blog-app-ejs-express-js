import express from "express";
import bodyParser from "body-parser";

const blogPosts = [];

const app = express();

const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", {posts: blogPosts});
});

app.get("/add-blog", (req, res) => {
    res.render("pages/addBlog.ejs");
});

app.get("/edit-blog/:id", (req, res) => {
  const id = req.params.id;
  const post = blogPosts[id]
  res.render("pages/editBlog.ejs", { post, id });
});

app.get("/search", (req,res) => {
  const query = req.query.q.toLowerCase();
  const results = blogPosts.filter(post => post.toLowerCase().includes(query));
  res.render("index.ejs", { posts: results, query });
})

app.post("/submit", (req,res) => {
    const text = req.body.text;
    blogPosts.push(text)
    res.redirect("/");
})

app.post("/edit/:id", (req,res) => {
  const id = req.params.id;
  const updatedText = req.body.text;
  blogPosts[id] = updatedText;

  res.redirect("/");
})

app.post("/delete/:id", (req,res) => {
  const id = req.params.id;
  blogPosts.splice(id, 1)

  res.redirect("/");
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
