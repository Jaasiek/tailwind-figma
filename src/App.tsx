import "./index.css";

import type { LucideIcon } from "lucide-react";
import {
  Clapperboard,
  ShieldCheck,
  Search,
  Star,
  Smartphone,
  Lock,
  ArrowRight,
} from "lucide-react";

function App() {
  type Feature = {
    id: number;
    name: string;
    description: string;
    Icon: LucideIcon;
    color: string;
  };

  const features: Feature[] = [
    {
      id: 1,
      name: "User-Friendly Interface",
      description:
        "Navigate effortlessly with our intuitive design, optimised for all devices. Enjoy a seamless experience whether you're on a computer or mobile.",
      Icon: Clapperboard,
      color: "gray",
    },
    {
      id: 2,
      name: "Secure Checkout",
      description:
        "Enjoy a safe shopping experience with multiple payment options and SSL encryption. Your personal and financial information is always protected.",
      Icon: ShieldCheck,
      color: "green",
    },
    {
      id: 3,
      name: "Advanced Search",
      description:
        "Find products quickly with advanced filters, sorting options, and suggestions. Save time and effortlessly locate exactly what you need with ease.",
      Icon: Search,
      color: "orange",
    },
    {
      id: 4,
      name: "Customer Reviews and Ratings",
      description:
        "Make informed decisions with detailed product reviews and ratings from other buyers. Trust the experiences of fellow shoppers to guide choices.",
      Icon: Star,
      color: "red",
    },
    {
      id: 5,
      name: "Mobile App Integration",
      description:
        "Enhance your shopping experience with our mobile app and push notifications. Stay updated on arrivals and exclusive offers directly on your phone.",
      Icon: Smartphone,
      color: "blue",
    },
    {
      id: 6,
      name: "Security Features",
      description:
        "Protect your data with fraud detection and two-factor authentication. Ensure a secure environment for all transactions and account activities.",
      Icon: Lock,
      color: "gray",
    },
  ];

  return (
    <>
      <div className="container max-w-6xl mx-auto px-4 lg:px-8 py-8 sm:px-6 sm:py-6">
        <header className="flex flex-col gap-5 mb-10">
          <h1 className="text-4xl font-semibold">
            Discorver the Exclusive Perks Today
          </h1>
          <p className="text-m text-gray-500 max-w-4xl">
            Explore key features designed to enhance your shopping experience
            with intuitive naviagtion, robust security, and seamless
            functionality.
          </p>
          <div className="flex gap-4 justify-center items-center border-2 border-gray-300 rounded-xl w-40 h-10 font-medium">
            <h3>See all features</h3>
            <ArrowRight className="w-4 h-4" />
          </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature: Feature) => {
            const FeatureIcon = feature.Icon;
            return (
              <div
                key={feature.id}
                className="border-2 rounded-xl p-4 sm:p-6"
                style={{ borderColor: feature.color }}
              >
                <FeatureIcon
                  className="w-6 h-6 sm:w-8 sm:h-8 mb-3 sm:mb-4 bg-gray-200 rounded-md"
                  style={{ color: feature.color }}
                />
                <h3 className="font-semibold mb-2 text-base sm:text-lhg">
                  {feature.name}
                </h3>
                <p className="text-gray-500 text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
