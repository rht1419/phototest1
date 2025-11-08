import Layout from "@/components/Layout";
import InfiniteGallery from "../components/ui/3d-gallery-photography";

export default function Gallery() {
  const sampleImages = [
    {
      src: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Mountain landscape",
    },
    {
      src: "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Ocean waves",
    },
    {
      src: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Forest path",
    },
    {
      src: "https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Desert dunes",
    },
    {
      src: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "City skyline",
    },
    {
      src: "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Northern lights",
    },
    {
      src: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Waterfall",
    },
    {
      src: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Sunset beach",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen pt-16 pb-20">
        {/* Hero Section with 3D Gallery */}
        <section className="relative h-screen w-full overflow-hidden">
          <InfiniteGallery
            images={sampleImages}
            speed={1.2}
            zSpacing={3}
            visibleCount={12}
            falloff={{ near: 0.8, far: 14 }}
            className="h-screen w-full"
          />
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-center px-3 mix-blend-exclusion text-white">
            <h1 className="font-playfair text-4xl md:text-7xl tracking-tight hero-title">
              <span className="italic">Our Portfolio</span>
            </h1>
          </div>

          <div className="absolute bottom-10 left-0 right-0 text-center font-poppins uppercase text-[11px] font-semibold text-white">
            <p>Use mouse wheel, arrow keys, or touch to navigate</p>
            <p className="opacity-60">Auto-play resumes after 3 seconds of inactivity</p>
          </div>
        </section>

        {/* Gallery Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center py-10">
            <h2 className="text-4xl font-playfair font-bold text-black mb-4 hero-title">
              Featured Collections
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-poppins">
              Explore our complete portfolio of photography and videography work
            </p>
            <div className="mt-8 p-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500 font-poppins">
                Continue prompting to expand the gallery with dedicated filtering and organization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}