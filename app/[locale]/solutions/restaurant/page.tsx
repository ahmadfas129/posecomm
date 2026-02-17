'use client';

export default function RestaurantPage() {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Restaurant Solutions
          </h1>
          <p className="text-xl text-gray-600">
sive POS for restaurants, cafes, and food service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Streamline Your Restaurant Operations
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              From quick-service to fine dining, our restaurant POS adapts to your needs with table management, kitchen display, and more.
            </p>
            <ul className="space-y-4">
              {['Table management', 'Kitchen display system', 'Order tracking', 'Menu customization', 'Staff scheduling'].map((feature) => (
                <li key={feature} className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Restaurant Features</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">🍽️ Table Management</h4>
                <p className="opacity-90">Visual floor plans and table status tracking</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">👨‍🍳 Kitchen Integration</h4>
                <p className="opacity-90">Send orders directly to kitchen displays</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">📱 Online Ordering</h4>
                <p className="opacity-90">Accept orders from your website or app</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
