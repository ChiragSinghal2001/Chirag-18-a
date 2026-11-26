const express = require("express");
const handlebars = require("handlebars");

const app = express();
const users = ["Alice", "Bob"];

app.use(express.urlencoded({ extended: true }));

const nav = `
  <nav>
    <a href="/">Home</a> |
    <a href="/about">About</a> |
    <a href="/contact">Contact</a> |
    <a href="/users">Users</a>
  </nav>
`;

function renderPage(title, body, data = {}) {
  const template = handlebars.compile(`
    <!DOCTYPE html>
    <html lang="en">
    <head><meta charset="UTF-8"><title>{{title}}</title></head>
    <body>
      ${nav}
      ${body}
    </body>
    </html>
  `);
  return template({ title, ...data });
}

app.get("/", (req, res) => {
  res.send(renderPage("Home", "<h1>Welcome to Express App</h1><p>Using Handlebars template engine with GET and POST routes.</p>"));
});

app.get("/about", (req, res) => {
  res.send(renderPage("About", "<h1>About Us</h1><p>Simple Express application with multiple routes.</p>"));
});

app.get("/contact", (req, res) => {
  res.send(renderPage("Contact", `
    <h1>Contact Us</h1>
    <form action="/contact" method="POST">
      <input type="text" name="name" placeholder="Your Name" required><br><br>
      <textarea name="message" placeholder="Your Message" required></textarea><br><br>
      <button type="submit">Send</button>
    </form>
  `));
});

app.post("/contact", (req, res) => {
  const { name, message } = req.body;
  res.send(renderPage("Message Sent", "<h1>Thank You, {{name}}!</h1><p>Your message: {{message}}</p><a href='/contact'>Back</a>", { name, message }));
});

app.get("/users", (req, res) => {
  res.send(renderPage("Users", `
    <h1>Users</h1>
    <form action="/users" method="POST">
      <input type="text" name="username" placeholder="Add user" required>
      <button type="submit">Add</button>
    </form>
    <ul>
      {{#each users}}<li>{{this}}</li>{{/each}}
    </ul>
  `, { users }));
});

app.post("/users", (req, res) => {
  const { username } = req.body;
  if (username && username.trim()) {
    users.push(username.trim());
  }
  res.redirect("/users");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
