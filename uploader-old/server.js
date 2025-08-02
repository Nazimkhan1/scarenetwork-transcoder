const express = require("express");
const multer = require("multer");
const app = express();
const run = require("./transcoding");
const cors = require("cors");
app.use(express.json());


// Enable CORS for all origins
app.use(cors());

// Video Transcoding API
app.post("/api/transcode", run, (req, res) => {
  const obj1 = JSON.parse(JSON.stringify(req.body));
 
  res.json({
    // 'response':res,
     "file_id":obj1.id,
     "job_id":res.locals.data.Job.Id,
     "msg": "Video Uploaded and Transcoding is in progress.",
     "status": "1"
  })

});

// just server running message
app.get("/", (req, res) => {
  res.send("Server up and running.");
});

// Start the server
app.listen(5000, () => {
  console.log("Server listening on port 5000");
});
