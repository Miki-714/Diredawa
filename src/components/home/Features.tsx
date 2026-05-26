import { Bed, Utensils, Wifi, Users, Clock } from "lucide-react";

const features = [
  {
    title: "Comfortable Rooms",
    desc: "Relax in our stylish",
    icon: <Bed size={24} />,
  },
  {
    title: "Fine Dining",
    desc: "Enjoy delicious local",
    icon: <Utensils size={24} />,
  },
  {
    title: "Free Wi-Fi",
    desc: "Stay connected with",
    icon: <Wifi size={24} />,
  },
  {
    title: "Meeting & Events",
    desc: "Perfect space for",
    icon: <Users size={24} />,
  },
  {
    title: "24/7 Service",
    desc: "We are here for you",
    icon: <Clock size={24} />,
  },
];

export const Features = () => (
  <div className="py-12 bg-white px-4">
    <div className="max-w-5xl mx-auto grid grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-2 text-hotel-green">
      {features.map((feature, i) => (
        <div key={i} className="flex flex-col items-center text-center gap-1">
          <div className="text-hotel-green mb-1">{feature.icon}</div>
          <span className="font-bold text-[10px] md:text-xs uppercase">
            {feature.title}
          </span>
          <p className="text-[9px] md:text-xs text-gray-500 leading-tight px-1">
            {feature.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
);
