import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { RELATIONSHIP_TIPS } from '../utils/constants';

function RelationshipTips() {
  const [expandedTip, setExpandedTip] = useState(null);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Communication Tips for Couples</h2>
        <p className="text-xl text-gray-600">
          Proven strategies to strengthen your relationship through better communication
        </p>
      </div>

      <div className="space-y-4">
        {RELATIONSHIP_TIPS.map(tip => (
          <div
            key={tip.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden transition-all"
          >
            <button
              onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-pink-50 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center font-bold">
                  {tip.id}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-800">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.brief}</p>
                </div>
              </div>
              <Heart
                className={`transition-transform ${expandedTip === tip.id ? 'rotate-180' : ''}`}
                size={24}
                fill={expandedTip === tip.id ? 'currentColor' : 'none'}
              />
            </button>
            {expandedTip === tip.id && (
              <div className="px-6 py-4 bg-pink-50 border-t">
                <p className="text-gray-700">{tip.details}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RelationshipTips;