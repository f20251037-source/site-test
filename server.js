const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("hello world from render!");
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
