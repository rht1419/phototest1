import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

// Service Card Component
function ServiceCard({
  icon,
  title,
  description,
  id,
}: {
  icon: string;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <Link to={`/services/${id}`} className="block h-full">
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-5xl overflow-hidden group">
          <div className="group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-playfair font-bold text-black mb-2 hero-title">{title}</h3>
          <p className="text-gray-600 text-sm font-poppins">{description}</p>
          <div className="mt-4 text-amber-500 font-poppins text-sm font-semibold flex items-center">
            Learn more
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Services() {
  const services = [
    {
      id: "wedding-shoots",
      icon: "📸",
      title: "Wedding Shoots",
      description:
        "Capture your special moments with cinematic storytelling and premium camera techniques.",
    },
    {
      id: "drone-shoots",
      icon: "🚁",
      title: "Drone Shoots",
      description:
        "Aerial perspectives that bring a new dimension to your visual narrative.",
    },
    {
      id: "corporate-films",
      icon: "🎬",
      title: "Corporate Films",
      description:
        "Professional video production for brands, events, and corporate communications.",
    },
    {
      id: "product-photography",
      icon: "🎯",
      title: "Product Photography",
      description:
        "Showcase your products in their best light with professional product photography.",
    },
    {
      id: "camera-rental",
      icon: "📷",
      title: "Camera Rental",
      description:
        "Premium camera gear available for rent. From DSLRs to cinema cameras.",
    },
    {
      id: "post-production",
      icon: "✂️",
      title: "Post Production",
      description:
        "Color grading, editing, and motion graphics to perfect your footage.",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-10">
            <h1 className="text-5xl font-playfair font-bold text-black mb-4 hero-title">
              Our Services
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-poppins">
              Explore our full range of photography, videography, and rental services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}