const express = require("express");
const path= require("path");
const mongoose = require("mongoose");
const app = express();

app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/",function(req,res){
    res.sendFile(path.join(__dirname, "index.html"));
})

mongoose.connect("mongodb://localhost:27017/eventdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Connection error:", err));


const eventSchema = new mongoose.Schema({
  title: { type: String, unique: true },
  date: String,
  time:String,
  venue: String,
  image: String
});

const Event = mongoose.model('Event', eventSchema);

app.get("/events", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.post("/addevent", async (req, res) => {
  try {
    const { title, date, time, venue, image } = req.body;

    const event = new Event({
        title: title,
        date: date,
        time: time,
        venue: venue,
        image: image
    });

    await event.save();
    res.status(200).json({ message: "Event saved" });
  } catch (err) {
    console.error("Failed to save event:", err);
    res.status(500).json({ error: "Failed to save event" });
  }
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
