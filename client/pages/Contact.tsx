import Layout from "@/components/Layout";

export default function Contact() {
  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-5xl font-playfair font-bold text-black mb-4 hero-title">
              Get In Touch
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto font-poppins">
              Contact us for bookings, inquiries, and more. You can reach us via WhatsApp, email,
              or phone as listed in the footer.
            </p>
            <div className="mt-8 p-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500 font-poppins">
                Continue prompting to add a contact form and expanded contact information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}