import { motion } from "motion/react";
import { ExternalLink, Github, Star } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Nivovax",
      subtitle: "Kitap Okuma Uygulaması",
      description:
        "Modern bir e-kitap okuma platformu. Kullanıcılar dijital kitap kütüphanelerini oluşturabilir, okuma ilerlemelerini takip edebilir ve notlar alabilirler. Dark/Light tema desteği, kitap işaretleme, arama ve filtreleme özellikleri içerir. Özel okuma modları ve tipografi ayarları ile kişiselleştirilebilir okuma deneyimi sunar.",
      tech: ["React", "TypeScript", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      features: [
        "E-kitap okuyucu (EPUB, PDF desteği)",
        "Kişisel kütüphane yönetimi",
        "Okuma ilerlemesi ve istatistikler",
        "Not alma ve işaretleme sistemi",
        "Kitap önerileri ve kategoriler",
        "Responsive tasarım",
      ],
      github: "https://github.com",
      demo: "https://example.com",
      featured: true,
    },
    {
      title: "Proje Yönetim Sistemi",
      subtitle: "Ekip Colaborasyon Platformu",
      description:
        "Agile metodolojileri destekleyen modern bir proje yönetim platformu. Kanban ve Scrum board'ları, sprint planlama, zaman takibi ve detaylı raporlama araçları sunar. Real-time işbirliği özellikleri sayesinde ekip üyeleri anlık olarak güncellemeleri görebilir. Drag & drop ile görev yönetimi, dosya paylaşımı ve yorum sistemi içerir.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Socket.io", "Tailwind CSS"],
      features: [
        "Kanban & Scrum board'ları",
        "Real-time collaboration",
        "Sprint planlama ve takibi",
        "Zaman ve kaynak yönetimi",
        "Detaylı analytics ve raporlar",
        "Rol tabanlı yetkilendirme",
      ],
      github: "https://github.com",
      demo: "https://example.com",
      featured: true,
    },
    {
      title: "NovaMind",
      subtitle: "Astronomik Keşif Uygulaması",
      description:
        "Uzay meraklıları için geliştirilmiş interaktif astronomi uygulaması. NASA ve ESA API'lerini kullanarak güncel uzay görüntüleri, gezegen bilgileri ve astronomik olayları sunar. 3D gökyüzü haritası, yıldız haritaları ve gök cisimlerinin gerçek zamanlı konumlarını gösterir. Günlük astronomi fotoğrafları, uzay haberleri ve eğitim içerikleri ile zenginleştirilmiş bir deneyim sunar.",
      tech: ["React", "Three.js", "NASA API", "Node.js", "Express", "Chart.js"],
      features: [
        "3D interaktif gökyüzü haritası",
        "Günlük astronomi görselleri (APOD)",
        "Gezegen ve yıldız bilgileri",
        "Gök olayları takvimi",
        "ISS (Uluslararası Uzay İstasyonu) takibi",
        "Uzay haberleri ve makaleler",
      ],
      github: "https://github.com",
      demo: "https://example.com",
      featured: true,
    },
    {
      title: "Sosyal Medya Dashboard",
      subtitle: "Çoklu Platform Yönetim Aracı",
      description:
        "Birden fazla sosyal medya hesabını tek yerden yönetebileceğiniz kapsamlı bir dashboard. Twitter, Instagram, Facebook ve LinkedIn entegrasyonları ile içerik planlama, zamanlama ve paylaşım yapabilirsiniz. Detaylı analitik raporlar, hashtag önerileri, engagement metrikleri ve takipçi analizi sunar. Toplu içerik paylaşımı ve otomatik yayınlama özellikleri ile zaman tasarrufu sağlar.",
      tech: ["Vue.js", "Node.js", "GraphQL", "MongoDB", "Bull Queue", "Chart.js"],
      features: [
        "Multi-platform entegrasyonlar",
        "İçerik planlama ve zamanlama",
        "Analitik dashboard ve raporlar",
        "Hashtag ve trend analizi",
        "Takipçi growth tracking",
        "Otomatik paylaşım sistemi",
      ],
      github: "https://github.com",
      demo: "https://example.com",
      featured: true,
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Projelerim</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Üzerinde çalıştığım ve geliştirdiğim bazı özel projeler. Her biri farklı
            teknolojiler ve çözümler kullanılarak oluşturulmuştur.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project Image/Visual */}
                <div className="h-64 lg:h-auto bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 flex items-center justify-center p-8 relative">
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500 text-slate-900 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Star size={12} fill="currentColor" />
                      Featured
                    </div>
                  )}
                  <div className="text-center">
                    <h3 className="text-white text-3xl font-bold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/80 text-lg">{project.subtitle}</p>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6">{project.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">
                      Özellikler:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="text-gray-400 text-sm flex items-start">
                          <span className="text-blue-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">
                      Teknolojiler:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-slate-700 text-sm rounded-full text-gray-300 border border-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-gray-300 transition-colors"
                    >
                      <Github size={16} />
                      View Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm text-white transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
            <h3 className="text-2xl font-semibold mb-3">Daha Fazla Proje</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              GitHub profilimde daha fazla açık kaynak proje ve katkılarımı
              inceleyebilirsiniz. Side-project'ler, deneysel çalışmalar ve
              community contributions.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-gray-300 transition-colors"
            >
              <Github size={20} />
              GitHub Profilimi Ziyaret Et
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}