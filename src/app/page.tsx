import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative">
        <Image 
          src="/ChurchBuilding.jpg" 
          alt="Gloria Dei Lutheran Church building" 
          width={1920} 
          height={600}
          className="w-full object-cover h-[60vh]"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold">Gloria Dei Lutheran Church</h1>
          <p className="mt-4 text-lg md:text-xl">A welcoming community of faith.</p>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="max-w-4xl mx-auto text-center py-16 px-4">
        <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
        <p className="mt-4 text-xl italic text-gray-600">&quot;To gather, empower, and send people into the world as disciples of the living Christ.&quot;</p>
      </div>

      {/* Key Information Cards */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-gray-50 p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Sunday Worship</h3>
            <p className="mt-2 text-lg text-gray-600">9:30 AM</p>
            <p className="mt-1 text-base text-gray-500">(In-Person and Facebook Live)</p>
          </div>
          <div className="text-center bg-gray-50 p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Address</h3>
            <p className="mt-2 text-lg text-gray-600">108 Brown St, Tecumseh, MI 49286</p>
          </div>
          <div className="text-center bg-gray-50 p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Phone</h3>
            <p className="mt-2 text-lg text-gray-600">(517) 423-7510</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto text-center py-16 px-4">
        <h2 className="text-3xl font-bold text-gray-800">Support Our Mission</h2>
        <p className="mt-4 text-lg text-gray-600">Your generosity helps us continue our work in the community and beyond.</p>
        <div className="mt-8">
          <Link href="/donate" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300">
            Online Giving
          </Link>
        </div>
      </div>
    </div>
  );
}
