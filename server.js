const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static('public'));
app.use(express.json());

const defaultCounts = () => ({
  "Canada": 0, "Mexico": 0, "USA": 0,
  "Australia": 0, "Iraq": 0, "IR Iran": 0, "Japan": 0, "Jordan": 0,
  "Korea Republic": 0, "Qatar": 0, "Saudi Arabia": 0, "Uzbekistan": 0,
  "Algeria": 0, "Cabo Verde": 0, "Congo DR": 0, "Côte d'Ivoire": 0,
  "Egypt": 0, "Ghana": 0, "Morocco": 0, "Senegal": 0,
  "South Africa": 0, "Tunisia": 0,
  "Curaçao": 0, "Haiti": 0, "Panama": 0,
  "Argentina": 0, "Brazil": 0, "Colombia": 0, "Ecuador": 0,
  "Paraguay": 0, "Uruguay": 0,
  "New Zealand": 0,
  "Austria": 0, "Belgium": 0, "Bosnia and Herzegovina": 0, "Croatia": 0,
  "Czechia": 0, "England": 0, "France": 0, "Germany": 0,
  "Netherlands": 0, "Norway": 0, "Portugal": 0, "Scotland": 0,
  "Spain": 0, "Sweden": 0, "Switzerland": 0, "Türkiye": 0
});

let voteCounts = defaultCounts();

// Reset all votes
app.post('/api/reset', (req, res) => {
  voteCounts = defaultCounts();
  io.emit('reset', voteCounts);
  res.json({ ok: true });
});

io.on('connection', (socket) => {
  console.log('A user connected');
  socket.emit('initial_data', voteCounts);

  socket.on('cast_vote', (data) => {
    if (voteCounts[data.country] !== undefined) {
      voteCounts[data.country]++;
    }
    io.emit('new_vote', {
      country: data.country,
      lat: data.lat,
      lng: data.lng,
      totals: voteCounts
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

const listener = http.listen(process.env.PORT || 5000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
