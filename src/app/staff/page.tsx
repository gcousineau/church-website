import Image from 'next/image';

const StaffPage = () => {
  const staff = [
    {
      name: "Ted Kerr",
      title: "Pastor",
      bio: "",
      image: "/PastorTed.jpg",
    },
    {
      name: "Kim Kendrek",
      title: "Parish Administrator",
      bio: "",
      image: "/staff-2.jpg",
    },
    {
      name: "Kirk Maki",
      title: "Music and Choir Director",
      bio: "",
      image: "/staff-3.jpg",
    },
    {
      name: "Jan Salsberry",
      title: "Pianist & Organist",
      bio: "",
      image: "/staff-4.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Leadership</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Meet Our Dedicated Staff
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {staff.map((person) => (
            <div key={person.name} className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-6">
              <div className="flex-shrink-0">
                <Image 
                  src={person.image} 
                  alt={`Portrait of ${person.name}`} 
                  width={128} 
                  height={128} 
                  className="rounded-full"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{person.name}</h3>
                <p className="text-lg text-blue-600 font-semibold">{person.title}</p>
                {person.bio && <p className="mt-4 text-gray-600">{person.bio}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaffPage;
