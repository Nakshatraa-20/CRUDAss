const db = {
  users: [],
  movies: [
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi",
      duration: 148,
      shows: [
        {
          showId: 101,
          time: "10:00 AM",
          pricePerSeat: 200,
          availableSeats: 50
        },
        {
          showId: 102,
          time: "2:00 PM",
          pricePerSeat: 250,
          availableSeats: 50
        }
      ]
    }
  ]
};

module.exports = db;