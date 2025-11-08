import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Layout from "@/components/Layout";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";
import InfiniteGallery from "@/components/ui/3d-gallery-photography";

// Animated Counter Component
function AnimatedCounter({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / 100;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">
        {count}+
      </div>
      <p className="text-gray-600">{label}</p>
    </div>
  );
}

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
    <Link to={`/services/${id}`} className="block">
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

// Testimonial Card Component
function TestimonialCard({
  quote,
  author,
  image,
}: {
  quote: string;
  author: string;
  image: string;
}) {
  return (
    <div className="bg-white rounded-lg p-8 shadow-lg">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-amber-500">
            ★
          </span>
        ))}
      </div>
      <p className="text-gray-700 mb-6 italic">"{quote}"</p>
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={author}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-black">{author}</p>
          <p className="text-sm text-gray-500">Verified Customer</p>
        </div>
      </div>
    </div>
  );
}

// Gallery Image Modal
function GalleryModal({
  image,
  onClose,
}: {
  image: string | null;
  onClose: () => void;
}) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-amber-500 transition-colors"
      >
        <X className="w-8 h-8" />
      </button>
      <img
        src={image}
        alt="Gallery"
        className="max-w-4xl max-h-[90vh] object-contain rounded-lg"
      />
    </div>
  );
}

// Main Index Component
export default function Index() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1606216174052-a576e4ee4320?w=600&h=600&fit=crop",
      category: "weddings",
    },
    {
      src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop",
      category: "corporate",
    },
    {
      src: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=600&h=800&fit=crop",
      category: "drone",
    },
    {
      src: "https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=600&h=600&fit=crop",
      category: "product",
    },
    {
      src: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop",
      category: "weddings",
    },
    {
      src: "https://images.unsplash.com/photo-1540575467063-178f50002cbc?w=600&h=600&fit=crop",
      category: "corporate",
    },
  ];

  const filteredGallery = galleryItems.filter(
    (item) => selectedFilter === "all" || item.category === selectedFilter
  );

  const testimonials = [
    {
      quote:
        "Royale Camera captured our wedding day in the most beautiful way. The cinematic style brought our memories to life. Highly recommend!",
      author: "Priya & Arjun",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      quote:
        "Professional team, exceptional quality, and outstanding customer service. They made our corporate video look absolutely stunning.",
      author: "Rajesh Kumar",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      quote:
        "The drone footage they captured gave us a perspective we never imagined. Truly innovative and creative team!",
      author: "Sarah Chen",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen bg-black overflow-hidden">
        {/* Automatic Carousel */}
        <div className="absolute inset-0 w-full h-full">
          <ImageAutoSlider />
        </div>

        {/* Parallax Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Capturing Stories Beyond the
              <span className="block">Lens</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Professional photography, videography & camera rentals across India
            </p>
            <div className="flex justify-center">
              <button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold py-3 px-8 rounded-lg transition-colors">
                Book a Shoot
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-white text-center">
            <p className="text-sm mb-2">Scroll to explore</p>
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-black mb-6 hero-title">
                About Aarya's Photography
              </h2>
              <p className="text-gray-600 text-lg mb-6 font-poppins">
                Aaryas Photography is the best place to book your wedding photography services located in Bangalore and as well as serving all round south India.
              </p>
              <p className="text-gray-600 text-lg mb-6 font-poppins">
                We are one of the most professional wedding photographers specialised in both candid and traditional photography and HD and cinematic wedding highlight video. We consists of 8 experienced members in our team work for completing the pre and post processing until delivering album and video.
              </p>
              <p className="text-gray-600 text-lg mb-6 font-poppins">
                Every event is a master piece we assure our clients that by our creative work. We will unfold your dreams into reality with 100% work commitment.
              </p>
              <p className="text-gray-600 text-lg mb-8 font-poppins">
                Our clients are hiring us just for our innovative way of clicking the quality pictures with props and our well experienced team work with highend cameras and cost effective packages in which our client are referring or hire us for clicking their special moments on their big day...
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-600 text-lg mb-4 font-poppins italic">
                  "So book us now just send ur requirement to email or call us. i will give the best quotation according to your budget...."
                </p>
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                  <div className="ml-4">
                    <p className="font-bold text-black">Sameksha</p>
                    <p className="text-gray-600">BCA, MBA (Marketing Manager)</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-black mb-4 hero-title">
              Our Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-poppins">
              From weddings to corporate events, we deliver exceptional visual
              experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-black mb-4 hero-title">
              Gallery
            </h2>
            <p className="text-gray-600 text-lg font-poppins">
              Explore our portfolio of stunning visual work
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["all", "weddings", "corporate", "drone", "product"].map(
              (filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    selectedFilter === filter
                      ? "bg-amber-500 text-black"
                      : "bg-gray-100 text-black hover:bg-gray-200"
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              )
            )}
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max">
            {filteredGallery.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg bg-gray-200 cursor-pointer h-64"
                onClick={() => setSelectedImage(item.src)}
              >
                <img
                  src={item.src}
                  alt="Gallery"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      <GalleryModal image={selectedImage} onClose={() => setSelectedImage(null)} />

      {/* Testimonials Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4 hero-title">
              Real Stories. Genuine Moments.
            </h2>
            <p className="text-gray-300 text-lg font-poppins">
              Hear from our satisfied clients
            </p>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative">
            <div className="flex items-center justify-center">
              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-amber-500 hover:bg-amber-600 text-black rounded-full p-3 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="w-full max-w-2xl mx-auto px-12">
                <TestimonialCard {...testimonials[currentTestimonial]} />
              </div>

              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-amber-500 hover:bg-amber-600 text-black rounded-full p-3 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial
                      ? "bg-amber-500"
                      : "bg-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=1920&h=600&fit=crop"
          alt="CTA Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4 hero-title">
            Ready to Create Magic?
          </h2>
          <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto font-poppins">
            Book your session or rent our premium camera gear today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-poppins font-semibold py-3 px-8 rounded-lg transition-colors luxury-button"
            >
              Book on WhatsApp
            </a>
            <button className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-poppins font-semibold py-3 px-8 rounded-lg transition-colors luxury-button">
              Get a Quote
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
