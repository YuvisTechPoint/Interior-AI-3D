import Link from 'next/link';
import { FaSearch, FaRegLightbulb, FaCube } from 'react-icons/fa';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-700 to-primary-900 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Find Your Perfect Laminate Design
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Discover laminate designs that match your exact specifications from top brands
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/search" className="btn-primary text-lg px-8 py-3 inline-flex items-center">
                <FaSearch className="mr-2" />
                Start Searching
              </Link>
              <Link href="/visualize" className="btn-secondary text-lg px-8 py-3 inline-flex items-center">
                <FaCube className="mr-2" />
                3D Visualization
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Laminate Finder</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our intelligent search helps you find the perfect laminate design across multiple brands
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <FaSearch className="text-primary-600 text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Multi-Brand Search</h3>
              <p className="text-gray-600">
                Search across Merino, Royal Touch, Century, Saket, Advance, and more in one place
              </p>
            </div>

            <div className="card p-6">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <FaRegLightbulb className="text-primary-600 text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Intelligent Matching</h3>
              <p className="text-gray-600">
                Our system understands your requirements and finds the closest matches
              </p>
            </div>

            <div className="card p-6">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <FaCube className="text-primary-600 text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">3D Visualization</h3>
              <p className="text-gray-600">
                See how laminates look in realistic 3D room environments with your exact dimensions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Visualization Section */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Visualize in 3D Before You Decide</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our advanced 3D visualization tool lets you see exactly how different laminate designs will look in your space. Input your room dimensions and try different combinations.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                    <span className="text-primary-600 font-bold text-sm">✓</span>
                  </div>
                  <p className="ml-3 text-gray-600">
                    Visualize two different room types with your exact dimensions
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                    <span className="text-primary-600 font-bold text-sm">✓</span>
                  </div>
                  <p className="ml-3 text-gray-600">
                    Apply different laminates to walls, floors, and dressing units
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                    <span className="text-primary-600 font-bold text-sm">✓</span>
                  </div>
                  <p className="ml-3 text-gray-600">
                    Save and share your favorite designs with clients or family
                  </p>
                </li>
              </ul>
              <Link href="/visualize" className="btn-primary inline-flex items-center">
                <FaCube className="mr-2" />
                Try 3D Visualization
              </Link>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-lg">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg flex items-center justify-center">
                <FaCube className="text-6xl text-gray-400" />
                <p className="text-gray-500 mt-4">3D Room Visualization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Perfect Laminate?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Start your search now and discover laminates that match your exact specifications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/search" className="btn-primary text-lg px-8 py-3 inline-flex items-center justify-center">
              <FaSearch className="mr-2" />
              Start Searching
            </Link>
            <Link href="/visualize" className="btn-secondary text-lg px-8 py-3 inline-flex items-center justify-center">
              <FaCube className="mr-2" />
              3D Visualization
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
} 