import React from 'react';
import { trustedBy } from '../../data/mock';

const TrustedBySection = () => {
  return (
    <section className="py-16 bg-[#13161C] border-y border-[#2A2D35]">
      <div className="container-ts">
        <div className="text-center mb-8">
          <p className="text-[#6B7280] text-sm uppercase tracking-wider font-medium">
            Trusted by leading communities
          </p>
        </div>

        {/* Scrolling logos */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...trustedBy, ...trustedBy].map((brand, index) => (
              <div
                key={`${brand}-${index}`}
                className="flex-shrink-0 px-8 py-4"
              >
                <span className="text-[#A0A0A0] font-semibold text-lg whitespace-nowrap hover:text-white transition-colors cursor-default">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </section>
  );
};

export default TrustedBySection;
