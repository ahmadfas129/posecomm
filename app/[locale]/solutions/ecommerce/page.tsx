'use client';

export default function EcommercePage() {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            E-commerce Solutions
          </h1>
          <p className="text-xl text-gray-600">
            Sell online and in-store with unified commerce
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Unified Commerce Platform
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              Sync your online and offline sales channels for a seamless omnichannel experience.
            </p>
            <ul className="space-y-4">
              {['Online store integration', 'Inventory synchronization', 'Shipping management', 'Customer accounts', 'Marketing tools'].map((feature) => (
                <li key={feature} className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">E-commerce Features</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">🛒 Online Store</h4>
                <p className="opacity-90">Beautiful, customizable online storefront</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">📦 Order Fulfillment</h4>
                <p className="opacity-90">Streamlined picking, packing, and shipping</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">🔄 Inventory Sync</h4>
                <p className="opacity-90">Real-time inventory across all channels</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
