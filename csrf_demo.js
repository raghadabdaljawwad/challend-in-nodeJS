import express from "express";
import cookieParser from "cookie-parser";
import csurf from "csurf";

const app = express();
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const csrfProtection = csurf({ cookie: true });

app.get("/form", csrfProtection, (req, res) => {

  res.send(`<form action="/process" method="POST">
    <input type="hidden" name="_csrf" value="${req.csrfToken()}">
    <button>Submit</button>
  </form>`);
});

app.post("/process", csrfProtection, (req, res) => {
  res.send("Form processed safely");
});

app.listen(3000);
