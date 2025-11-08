import Layout from "@/components/Layout";

export default function Rentals() {
  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-5xl font-playfair font-bold text-black mb-4 hero-title">
              Camera Rentals
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-poppins">
              Premium camera gear available for rent. From professional DSLRs to high-end cinema
              cameras, we have the equipment you need.
            </p>
            <div className="mt-8 p-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500 font-poppins">
                Continue prompting to add detailed rental catalog, pricing, and booking system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}