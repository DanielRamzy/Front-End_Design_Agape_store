import { motion } from 'framer-motion';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

/**
 * Agape Streetwear - Modern Minimalist Spirituality Design
 * Premium Christian hoodie brand with clean aesthetics and faith-forward messaging
 */

const products = [
  {
    id: '1',
    name: 'Walk By Faith',
    description: 'Forest green oversized hoodie with minimalist back graphic. Perfect for everyday wear.',
    price: 79,
    image:
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663455365665/Y6i9Lf2Bhj9QkNdduFfU2n/hoodie_forest_green_e4bc19aa.jpg',
    colors: ['#2D5016', '#1A1A1A', '#E8DCC8'],
    featured: true,
  },
  {
    id: '2',
    name: 'Grace',
    description: 'Sand beige hoodie with embroidered olive branch. Comfort meets spirituality.',
    price: 79,
    image:
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663455365665/Y6i9Lf2Bhj9QkNdduFfU2n/hoodie_sand_11f4885f.jpg',
    colors: ['#E8DCC8', '#2D5016', '#F5F5F0'],
  },
  {
    id: '3',
    name: 'Selah',
    description: 'Charcoal grey hoodie with elegant serif typography and psalm reference.',
    price: 79,
    image:
      'https://d2xsxph8kpxj0f.cloudfront.net/310519663455365665/Y6i9Lf2Bhj9QkNdduFfU2n/hoodie_charcoal_3b3bb26c.jpg',
    colors: ['#2C2C2C', '#2D5016', '#E8DCC8'],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        image="https://d2xsxph8kpxj0f.cloudfront.net/310519663455365665/Y6i9Lf2Bhj9QkNdduFfU2n/agape_hero_7955c4cb.jpg"
        title="Walk By Faith"
        subtitle="Premium Christian streetwear for the modern believer. Wear your faith with confidence and style."
        cta="Explore Collection"
      />

      {/* Featured Collections */}
      <section className="py-20 md:py-32 bg-background" id="collections">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Collections
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each piece is thoughtfully designed with premium materials and meaningful messages
              that inspire faith and confidence in your daily journey.
            </p>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* View All CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg"
            >
              View All Products
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 bg-secondary/20" id="about">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About Agape
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Agape means unconditional love, the foundation of our brand. We believe that faith
                should be visible, bold, and beautiful. Our mission is to create premium Christian
                apparel that empowers believers to express their faith authentically in the modern
                world.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Every hoodie is crafted with intention, using sustainable materials and ethical
                manufacturing practices. We are not just selling clothes; we are creating a community
                of believers who walk by faith, not by sight.
              </p>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/10 to-secondary/20 rounded-lg p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary/20 mb-4">A</div>
                  <p className="text-primary text-lg font-semibold">Agape Streetwear</p>
                  <p className="text-muted-foreground text-sm mt-2">Walk By Faith</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-foreground text-center mb-16"
          >
            Our Values
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Quality',
                description:
                  'We use only the finest materials and ethical manufacturing to ensure every piece lasts.',
                icon: '✨',
              },
              {
                title: 'Authentic Faith',
                description:
                  'Our designs are meaningful, never preachy. We celebrate faith with style and subtlety.',
                icon: '✝️',
              },
              {
                title: 'Community',
                description:
                  'We build a community of believers who support each other and walk together in faith.',
                icon: '🤝',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground" id="contact">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Walk By Faith?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
              Join our community and express your faith with premium Christian streetwear.
            </p>
            <Button
              size="lg"
              className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-semibold px-8 py-6 text-lg"
            >
              Shop Now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
