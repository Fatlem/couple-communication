import React from 'react';
import { Heart, MessageCircle, BookOpen } from 'lucide-react';

function AboutUs() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Heart className="mx-auto text-pink-500 mb-4" size={64} fill="currentColor" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About Love Connect</h2>
        </div>
        
        <div className="space-y-6 text-gray-600">
          <p>
            Love Connect was created with a simple mission: to help couples strengthen their 
            relationships through better communication. We believe that strong, healthy communication 
            is the foundation of every lasting relationship.
          </p>
          
          <p>
            In today's busy world, it's easy for couples to drift apart. Our platform provides 
            dedicated tools and resources to help you stay connected with your partner, express 
            your feelings, and maintain that special bond.
          </p>
          
          <div className="bg-pink-50 rounded-xl p-6 my-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Our Features</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MessageCircle className="text-pink-500 mt-1" size={20} />
                <span><strong>Chat Room:</strong> Real-time messaging to stay connected throughout the day</span>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="text-purple-500 mt-1" size={20} />
                <span><strong>Shared Notes:</strong> Write and share love letters, thoughts, and memories</span>
              </li>
              <li className="flex items-start gap-3">
                <Heart className="text-pink-500 mt-1" size={20} />
                <span><strong>Relationship Tips:</strong> Expert advice on improving communication</span>
              </li>
            </ul>
          </div>
          
          <p>
            Whether you're in a new relationship or have been together for years, Love Connect 
            is here to support your journey together. We're committed to helping couples build 
            stronger, more fulfilling relationships through open and honest communication.
          </p>
          
          <div className="text-center mt-8 pt-8 border-t">
            <p className="text-lg font-semibold text-gray-800">
              Made with <Heart className="inline text-pink-500" size={20} fill="currentColor" /> for couples everywhere
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;