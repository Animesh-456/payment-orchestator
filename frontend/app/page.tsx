'use client';
import { useState } from 'react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  async function generatePaymentLink() {
    try {
      setIsLoading(true);
      const response = await fetch('/api/create-payment', {
        method: 'POST',
      });
      const data = await response.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      console.error('Payment error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Premium Plan</h1>
          <p className="text-gray-600 mt-2">Complete your purchase</p>
        </div>

        {/* Price Card */}
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-700">Amount</span>
            <span className="text-2xl font-bold text-gray-800">$20.00</span>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-600">
              ✓ Full access to premium features
            </p>
            <p className="text-sm text-gray-600 mt-2">
              ✓ One-time payment
            </p>
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={generatePaymentLink}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium
                     hover:bg-blue-700 transition-colors disabled:bg-blue-300"
        >
          {isLoading ? 'Processing...' : 'Pay Now'}
        </button>

        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center text-sm text-gray-500">
            <svg 
              className="w-4 h-4 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
              />
            </svg>
            Secure payment via Stripe
          </div>
        </div>
      </div>
    </main>
  );
}
