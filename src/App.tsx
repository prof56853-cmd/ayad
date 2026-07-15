import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">
          My Google AI Studio App
        </h1>
        <p className="text-center text-gray-600">
          Welcome to your app with Vercel Speed Insights enabled!
        </p>
      </div>
      <SpeedInsights />
    </div>
  );
}
