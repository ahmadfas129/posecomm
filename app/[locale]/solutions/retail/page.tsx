'use client';

export default function RetailPage() {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Retail Solutions
          </h1>
          <p className="text-xl text-gray-600">
            Complete POS system designed for retail businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Built for Retail Success
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              Our retail POS solution helps you manage inventory, process transactions, and grow your business with powerful analytics.
            </p>
            <ul className="space-y-4">
              {['Inventory tracking', 'Multi-location support', 'Customer loyalty programs', 'Real-time reporting', 'Employee management'].map((feature) => (
                <li key={feature} className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Key Features</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">🛍️ Product Management</h4>
                <p className="opacity-90">Easily manage thousands of products with SKU tracking</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">💳 Payment Processing</h4>
                <p className="opacity-90">Accept all major payment methods securely</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">📊 Sales Analytics</h4>
                <p className="opacity-90">Make data-driven decisions with real-time insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
