import React from 'react';
import { MessageCircle, BookOpen, Heart } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import { PAGES } from '../utils/constants';

function HomePage({ setCurrentPage }) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Strengthen Your Bond Through Communication
        </h1>
        <p className="text-xl text-gray-600">
          A dedicated space for couples to connect, share, and grow together
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <FeatureCard
          icon={MessageCircle}
          title="Chat Together"
          description="Real-time messaging to stay connected throughout the day"
          onClick={() => setCurrentPage(PAGES.CHAT)}
          color="pink"
        />
        <FeatureCard
          icon={BookOpen}
          title="Share Notes"
          description="Write and share love letters, thoughts, and memories"
          onClick={() => setCurrentPage(PAGES.NOTES)}
          color="purple"
        />
        <FeatureCard
          icon={Heart}
          title="Relationship Tips"
          description="Learn proven strategies to improve communication"
          onClick={() => setCurrentPage(PAGES.TIPS)}
          color="blue"
        />
      </div>
      
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Why Communication Matters
        </h2>
        <p className="text-gray-600 mb-4">
          Strong communication is the foundation of every healthy relationship. It builds trust, 
          resolves conflicts, and deepens emotional connection between partners.
        </p>
        <p className="text-gray-600">
          This platform provides tools to help you and your partner communicate better, 
          express feelings openly, and maintain that special connection even when apart.
        </p>
      </div>
    </div>
  );
}

export default HomePage;