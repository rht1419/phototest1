import Layout from "@/components/Layout";
import { Link, useParams } from "react-router-dom";

// Service data with carousel items
const serviceData = {
  "wedding-shoots": {
    title: "Wedding Shoots",
    icon: "📸",
    description: "Capture your special moments with cinematic storytelling and premium camera techniques.",
    detailedDescription: "Our wedding photography service goes beyond traditional wedding photos to create a cinematic narrative of your special day. We combine artistic vision with technical expertise to capture not just moments, but emotions, stories, and the essence of your love story.",
    features: [
      "Pre-wedding consultation to understand your vision",
      "Full-day coverage with two photographers",
      "Cinematic storytelling approach",
      "High-resolution edited photos",
      "Private online gallery for easy sharing",
      "Complimentary engagement shoot",
      "Album design and printing services"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&auto=format&fit=crop&q=80",
        title: "Romantic Sunset Embrace",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80",
        title: "Sacred Vow Exchange",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1511452885600-a3d2c9148a31?w=900&auto=format&fit=crop&q=80",
        title: "First Dance Together",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1511286168917-317e2f00f89c?w=900&auto=format&fit=crop&q=80",
        title: "Bridal Preparation",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1511452885600-a3d2c9148a31?w=900&auto=format&fit=crop&q=80",
        title: "Family Group Portrait",
      },
    ],
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop"
  },
  "drone-shoots": {
    title: "Drone Shoots",
    icon: "🚁",
    description: "Aerial perspectives that bring a new dimension to your visual narrative.",
    detailedDescription: "Our drone photography and videography services provide breathtaking aerial perspectives that add a wow factor to any project. From real estate showcases to event coverage and cinematic films, our certified drone operators capture stunning footage with professional-grade equipment.",
    features: [
      "Certified drone pilots with commercial licenses",
      "4K video and high-resolution photography",
      "360-degree panoramic shots",
      "Smooth cinematic movements",
      "Real-time video transmission",
      "Indoor and outdoor capabilities",
      "Fast turnaround times"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=900&auto=format&fit=crop&q=80",
        title: "City Skyline Panorama",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&auto=format&fit=crop&q=80",
        title: "Mountain Range Overview",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1505228395891-9a51e781709d?w=900&auto=format&fit=crop&q=80",
        title: "Beach Resort Aerial",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1505228395891-9a51e781709d?w=900&auto=format&fit=crop&q=80",
        title: "Event Coverage Wide Shot",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1505228395891-9a51e781709d?w=900&auto=format&fit=crop&q=80",
        title: "Real Estate Property View",
      },
    ],
    image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=800&h=600&fit=crop"
  },
  "corporate-films": {
    title: "Corporate Films",
    icon: "🎬",
    description: "Professional video production for brands, events, and corporate communications.",
    detailedDescription: "Our corporate video production services help businesses communicate their message effectively through compelling visual storytelling. From brand videos to training materials and event coverage, we create professional content that engages audiences and achieves your business objectives.",
    features: [
      "Concept development and scriptwriting",
      "Professional crew and equipment",
      "Multi-camera setups for events",
      "Interviews and testimonials",
      "Motion graphics and animations",
      "Voiceover and music licensing",
      "Multiple format deliveries"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
        title: "Boardroom Meeting",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
        title: "Product Launch Presentation",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
        title: "Team Building Activity",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
        title: "Training Session",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
        title: "Company Event Coverage",
      },
    ],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
  },
  "product-photography": {
    title: "Product Photography",
    icon: "🎯",
    description: "Showcase your products in their best light with professional product photography.",
    detailedDescription: "Our product photography services help e-commerce businesses and brands showcase their products in the best possible light. We combine technical expertise with creative styling to create images that drive sales and build brand identity.",
    features: [
      "Studio and on-location shooting",
      "Professional lighting setup",
      "Product retouching and editing",
      "360-degree product views",
      "Lifestyle and scale shots",
      "Batch processing for large catalogs",
      "E-commerce platform optimization"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        title: "Electronics Product Shot",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        title: "Fashion Wear Display",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        title: "Home Decor Items",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        title: "Beauty Products",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        title: "Food Items Presentation",
      },
    ],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop"
  },
  "camera-rental": {
    title: "Camera Rental",
    icon: "📷",
    description: "Premium camera gear available for rent. From DSLRs to cinema cameras.",
    detailedDescription: "Our camera rental service provides access to professional-grade equipment without the investment. Whether you're a beginner learning photography or a professional needing specific gear, we offer a wide range of equipment at competitive rates.",
    features: [
      "DSLR and mirrorless cameras",
      "Cinema cameras and accessories",
      "Professional lenses and filters",
      "Lighting equipment and modifiers",
      "Drones and gimbals",
      "Audio recording equipment",
      "Flexible rental periods"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=80",
        title: "DSLR Camera",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=80",
        title: "Cinema Camera Setup",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=80",
        title: "Lens Collection",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=80",
        title: "Professional Lighting Kit",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&auto=format&fit=crop&q=80",
        title: "Drone System",
      },
    ],
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop"
  },
  "post-production": {
    title: "Post Production",
    icon: "✂️",
    description: "Color grading, editing, and motion graphics to perfect your footage.",
    detailedDescription: "Our post-production services transform raw footage into polished, professional content. Our team of skilled editors and colorists work with the latest software to enhance your visuals and bring your creative vision to life.",
    features: [
      "Video editing and color correction",
      "Audio mixing and sound design",
      "Visual effects and motion graphics",
      "Color grading for cinematic look",
      "Format conversion and optimization",
      "Subtitle and caption creation",
      "Quick turnaround options"
    ],
    carouselItems: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=900&auto=format&fit=crop&q=80",
        title: "Color Grading Workspace",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=900&auto=format&fit=crop&q=80",
        title: "Motion Graphics Design",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=900&auto=format&fit=crop&q=80",
        title: "Sound Mixing Studio",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=900&auto=format&fit=crop&q=80",
        title: "Visual Effects Creation",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=900&auto=format&fit=crop&q=80",
        title: "Final Project Output",
      },
    ],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae6b91?w=800&h=600&fit=crop"
  }
};

// Auto Carousel Component for Service Detail Pages
function AutoCarousel({ items }: { items: { id: number; url: string; title: string }[] }) {
  const duplicatedItems = [...items, ...items];
  
  return (
    <>
      <style>{`
        @keyframes scroll-left-detail {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .detail-infinite-scroll {
          animation: scroll-left-detail 25s linear infinite;
          display: flex;
          width: max-content;
        }

        .detail-scroll-container {
          overflow: hidden;
          width: 100%;
          height: 100vh;
          max-height: 90vh;
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .detail-carousel-image {
          flex: 0 0 auto;
          width: 100vw;
          height: 100vh;
          max-height: 90vh;
          object-fit: cover;
        }

        @media (min-width: 768px) {
          .detail-carousel-image {
            width: 100vw;
            height: 100vh;
            max-height: 90vh;
          }
        }

        @media (min-width: 1024px) {
          .detail-carousel-image {
            width: 100vw;
            height: 100vh;
            max-height: 90vh;
          }
        }
      `}</style>

      <div className="detail-scroll-container w-full">
        <div className="detail-infinite-scroll">
          {duplicatedItems.map((item, index) => (
            <img
              key={`${item.id}-${index}`}
              src={item.url}
              alt={item.title}
              className="detail-carousel-image"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default function ServiceDetail() {
  const { serviceId } = useParams();
  
  // Get service data or default to not found
  const service = serviceData[serviceId as keyof typeof serviceData] || {
    title: "Service Not Found",
    icon: "❓",
    description: "The service you're looking for doesn't exist.",
    detailedDescription: "We couldn't find the service you were looking for. Please check the URL or return to our services page to explore our offerings.",
    features: [],
    carouselItems: [],
    image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=800&h=600&fit=crop"
  };

  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20 bg-white text-black">
        <div className="mb-8 px-4 sm:px-6 lg:px-8">
          <Link 
            to="/services" 
            className="text-amber-500 hover:text-amber-600 font-poppins flex items-center"
          >
            ← Back to Services
          </Link>
        </div>
        
        {/* Hero Section with Auto Carousel */}
        <div className="w-full bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-black text-center mb-8 hero-title pt-10">
              {service.title} Showcase
            </h1>
            <AutoCarousel items={service.carouselItems} />
          </div>
        </div>
        
        {/* Service Details Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl mb-4">{service.icon}</div>
              <h1 className="text-4xl font-playfair font-bold text-black mb-4 hero-title">
                {service.title}
              </h1>
              <p className="text-gray-600 text-lg mb-6 font-poppins">
                {service.description}
              </p>
              <p className="text-gray-700 mb-8 font-poppins">
                {service.detailedDescription}
              </p>
              
              {service.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-playfair font-bold text-black mb-4">
                    What's Included
                  </h2>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start font-poppins">
                        <span className="text-amber-500 mr-2">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="flex flex-wrap gap-4">
                <button className="bg-amber-500 hover:bg-amber-600 text-black font-poppins font-semibold py-3 px-6 rounded-lg transition-colors luxury-button">
                  Book This Service
                </button>
                <button className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-poppins font-semibold py-3 px-6 rounded-lg transition-colors luxury-button">
                  Request a Quote
                </button>
              </div>
            </div>
            
            <div>
              <img 
                src={service.image} 
                alt={service.title} 
                className="rounded-lg shadow-lg w-full object-cover h-[500px]"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}