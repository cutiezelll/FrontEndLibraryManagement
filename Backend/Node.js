 
 fetch("http://localhost:5153/swagger/v1/swagger.json")
  .then(res => res.json())
  .then(data => console.log(data));
  useEffect(() => {
  fetch("http://localhost:5153/swagger/v1/swagger.json")
    .then(res => res.json())
    .then(data => console.log(data));
}, []);

const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

app.get("/api/test", (req, res) => {
  res.json({ message: "Connected successfully!" });
});

app.listen(3000, () => console.log("Backend running on port 3000"));