import Layout from "@/components/Layout";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="min-h-screen">
        <ContainerScroll
          titleComponent={
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center py-10"
              >
                <h1 className="text-4xl md:text-6xl hero-title text-black dark:text-white mb-6">
                  About <span className="gold-text">Aarya's Photography</span>
                </h1>
              </motion.div>
            </>
          }
        >
          <div className="flex flex-col items-center justify-center h-full">
            <div className="relative w-full max-w-4xl mx-auto">
              {/* Replace this with your actual image */}
              <img 
                src="https://images.unsplash.com/photo-1506748686240-3b7d5a5f4d0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
                alt="Aarya's Photography" 
                className="rounded-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </ContainerScroll>
      </div>
    </Layout>
  );
}