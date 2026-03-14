const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");
const path = require("path");
const connectDB = require("./db/connectDB");
const session = require("express-session");
const nocache = require("nocache");

app.use(nocache());
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");
app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use((err, req, res, next) => {
  if (err) {
    res.status(500).send("Something went wrong");
    console.log(err);
  }
  next();
});
app.get("/", (req, res) => {
  res.redirect("/user/login");
});

app.use("/user", userRoutes);
app.use("/admin", adminRoutes);

connectDB();

app.listen(3000, () => {
  console.log("started at 3000");
});
