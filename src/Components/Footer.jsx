import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      
      {/* Subtle divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-[30%] h-[30%] bg-blue-600/20 blur-[140px]" />
      <div className="absolute bottom-0 right-1/4 w-[30%] h-[30%] bg-purple-600/20 blur-[140px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-16 py-24">

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 font-bold mb-6">
            Let’s build something meaningful
          </p>

          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
            Have an idea, product, or problem
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
              worth solving?
            </span>
          </h2>

          <p className="text-xl text-gray-400 leading-relaxed">
            I’m always open to discussing new projects, product ideas, or
            opportunities where design and engineering meet.
          </p>
        </motion.div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 pt-12 border-t border-white/10">
          
          {/* Identity */}
          <div>
            <h3 className="text-2xl font-bold mb-2">
              Sudheer Jollugalla
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Product Designer & Full-Stack Developer
            </p>
            <p className="text-xs text-gray-500 max-w-sm">
              Designing intuitive user experiences and building scalable digital
              products with clarity and purpose.
            </p>
          </div>

          {/* Meta / Copyright */}
          <div className="text-sm text-gray-500 text-left md:text-right space-y-2">
            <p>Based in India</p>
            <p>
              © {new Date().getFullYear()} Sudheer Jollugalla
            </p>
            <p className="italic text-gray-600">
              Crafted with intent, not templates.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
