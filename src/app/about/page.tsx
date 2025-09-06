
import Image from 'next/image';

const AboutPage = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">About Gloria Dei</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            A Welcoming Community of Faith
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800">What to Expect</h3>
              <p className="mt-4 text-lg text-gray-600">We welcome you to join us for worship! Our services follow a traditional Lutheran format, and we embrace a &quot;come as you are&quot; approach to dress. Holy Communion is celebrated every week and is open to all who wish to receive it.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800">Our Beliefs</h3>
              <p className="mt-4 text-lg text-gray-600">Gloria Dei is a proud congregation of the Evangelical Lutheran Church in America (ELCA). We are a community committed to God&apos;s grace, love, and forgiveness for all people.</p>
              <p className="mt-4">
                <a href="https://www.elca.org" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-blue-600 hover:text-blue-800">
                  Learn more about the ELCA &rarr;
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
            <Image 
              src="/sanctuary.jpg" 
              alt="Church sanctuary" 
              width={800} 
              height={500}
              className="w-full max-w-4xl mx-auto h-auto rounded-lg shadow-lg"
            />
        </div>

        <div className="mt-16 text-center">
            <Image 
              src="/ChurchStainGlassWindow.jpg" 
              alt="Church stain glass window" 
              width={800} 
              height={500}
              className="w-full max-w-4xl mx-auto h-auto rounded-lg shadow-lg"
            />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
