const express = require("express");
const signinRoute = require("./signin")
const signupRoute = require("./signup")

const app = express();

app.use(express.json());

console.log("1");

app.get("/", (req, res) => {
    res.send("Server is running");
});

console.log("2");

// app.use("/signin", signinRoute)
app.use("/signup", signupRoute)
console.log("3");



app.listen(3000, () => {
    console.log("Server started on port 3000");
});