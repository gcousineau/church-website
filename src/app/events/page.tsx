import Image from 'next/image';

const EventsPage = () => {
  const events = [
    {
      title: "Community Picnic",
      date: "Saturday, September 20, 2025",
      time: "12:00 PM - 4:00 PM",
      location: "City Park",
      description: "Join us for a fun-filled day of food, games, and fellowship. We will provide the main course, please bring a side dish or dessert to share.",
    },
    {
      title: "Youth Group Movie Night",
      date: "Friday, September 26, 2025",
      time: "7:00 PM - 9:00 PM",
      location: "Church Youth Room",
      description: "A fun night for our youth group to watch a movie and hang out. Popcorn and drinks will be provided.",
    },
    {
      title: "Worship Night",
      date: "Sunday, September 28, 2025",
      time: "6:00 PM - 7:30 PM",
      location: "Church Sanctuary",
      description: "A special night of worship and prayer. Come and seek the Lord with us.",
    },
    {
      title: "Men's Breakfast",
      date: "Saturday, October 4, 2025",
      time: "8:00 AM - 9:30 AM",
      location: "Church Fellowship Hall",
      description: "All men are invited to join us for a time of food, fellowship, and a short devotional.",
    },
    {
      title: "Christmas Eve Service",
      date: "Wednesday, December 24, 2025",
      time: "7:00 PM",
      location: "Church Sanctuary",
      description: "Join us for a special candlelight service as we celebrate the birth of our Savior.",
      image: "/InsideChurchChristmas.jpg",
    },
    {
      title: "Easter Service",
      date: "Sunday, April 5, 2026",
      time: "9:30 AM",
      location: "Church Sanctuary",
      description: "Celebrate the resurrection of our Lord and Savior, Jesus Christ.",
      image: "/EasterPulpitLayout.jpg",
    },
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Community & Events</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Join Us for Fellowship
          </p>
        </div>

        <div className="mt-12">
          <div className="space-y-10">
            {events.map((event, index) => (
              <div key={index} className="bg-gray-50 rounded-lg shadow-md overflow-hidden p-6">
                {event.image && (
                  <div className="mb-4">
                    <Image
                      src={event.image}
                      alt={event.title}
                      width={800}
                      height={500}
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-800">{event.title}</h3>
                <div className="mt-2 sm:flex sm:items-center sm:justify-between">
                  <p className="text-lg font-medium text-gray-600">{event.date} at {event.time}</p>
                  <p className="mt-2 sm:mt-0 text-lg text-gray-600"><strong>Location:</strong> {event.location}</p>
                </div>
                <p className="mt-4 text-gray-700">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
