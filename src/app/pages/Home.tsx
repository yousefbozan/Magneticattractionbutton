import { motion } from "motion/react";
import { Code2, Rocket, Sparkles, TrendingUp, Users, Zap } from "lucide-react";
import { Link } from "react-router";

export default function Home() {
  const stats = [
    { label: "Yıllık Deneyim", value: "7+" },
    { label: "Tamamlanan Proje", value: "50+" },
    { label: "Mutlu Müşteri", value: "30+" },
    { label: "Kod Satırı", value: "100K+" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm">
                Yazılım Mühendisi & Full Stack Developer
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              Merhaba, Ben{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                Yusuf Bozan
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-400 mb-4">
              Modern teknolojilerle hayalleri gerçeğe dönüştürüyorum
            </p>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto mb-12">
              7+ yıllık deneyimimle React, Node.js, TypeScript ve cloud
              teknolojileri kullanarak ölçeklenebilir, performanslı ve
              kullanıcı odaklı web uygulamaları geliştiriyorum. Temiz kod
              yazmak, en iyi pratikleri uygulamak ve sürekli öğrenmek benim
              için bir tutkudur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/projects"
                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Projelerime Göz At
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-lg transition-colors"
              >
                İletişime Geç
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-blue-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Neler Yapıyorum?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Full-stack geliştirme konusunda uzmanlaşmış, modern web
              teknolojileri ile end-to-end çözümler sunuyorum
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Code2 className="text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Frontend Geliştirme</h3>
              <p className="text-gray-400 mb-4">
                React, Next.js ve TypeScript ile modern, responsive ve
                performanslı kullanıcı arayüzleri oluşturuyorum. Component
                tabanlı mimari, state yönetimi ve modern CSS framework'leriyle
                çalışıyorum.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  React
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Next.js
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  TypeScript
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Tailwind
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-purple-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                <Rocket className="text-purple-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Backend & API</h3>
              <p className="text-gray-400 mb-4">
                Node.js, Express ve modern backend framework'leriyle RESTful ve
                GraphQL API'ler geliştiriyorum. Veritabanı tasarımı,
                authentication, caching ve mikroservis mimarisi konularında
                deneyimliyim.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Node.js
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Express
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  MongoDB
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  PostgreSQL
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-green-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                <Sparkles className="text-green-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">UI/UX & Design</h3>
              <p className="text-gray-400 mb-4">
                Kullanıcı deneyimine odaklı, erişilebilir ve modern arayüzler
                tasarlıyorum. Figma ile tasarım sistemleri oluşturup,
                animasyonlar ve mikro-etkileşimlerle kullanıcı deneyimini
                zenginleştiriyorum.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Figma
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  UI/UX
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Framer Motion
                </span>
                <span className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300">
                  Responsive
                </span>
              </div>
            </motion.div>
          </div>

          {/* Additional Services */}
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-yellow-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                <Zap className="text-yellow-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">DevOps & Deployment</h3>
              <p className="text-gray-400 mb-4">
                Docker, CI/CD pipeline'ları ve cloud platformları (AWS, Vercel,
                Heroku) ile uygulamaları production'a taşıma ve sürekli
                entegrasyon konularında deneyimliyim.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-red-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors">
                <TrendingUp className="text-red-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Performans Optimizasyonu</h3>
              <p className="text-gray-400 mb-4">
                Web performansı, SEO optimizasyonu, lazy loading, code
                splitting ve bundle optimization gibi tekniklerle uygulamaları
                hızlandırıyorum.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-indigo-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                <Users className="text-indigo-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Mentörlük & Ekip Çalışması</h3>
              <p className="text-gray-400 mb-4">
                Agile metodolojileri, code review süreçleri ve junior
                developer'lara mentorluk yaparak ekip başarısına katkıda
                bulunuyorum.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Teknoloji Yığınım
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Günlük olarak kullandığım ve uzman olduğum teknolojiler
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              "React",
              "TypeScript",
              "Node.js",
              "Next.js",
              "Tailwind CSS",
              "MongoDB",
              "PostgreSQL",
              "Docker",
              "Git",
              "AWS",
              "GraphQL",
              "Redis",
              "Express",
              "Prisma",
              "Jest",
              "Webpack",
              "Socket.io",
              "Vercel",
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-slate-800/30 rounded-lg border border-slate-700 text-center hover:border-blue-500 hover:bg-slate-800/50 transition-all"
              >
                <p className="text-gray-300">{tech}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}