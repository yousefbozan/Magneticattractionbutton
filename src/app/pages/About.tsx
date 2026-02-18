import { motion } from "motion/react";
import { Award, BookOpen, Briefcase, Coffee, GraduationCap, Heart, Target } from "lucide-react";

export default function About() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Solutions A.Ş.",
      period: "2023 - Günümüz",
      description:
        "React, Next.js ve Node.js kullanarak enterprise-level web uygulamaları geliştirme. Mikroservis mimarisi ile ölçeklenebilir backend sistemleri tasarlama. 5 kişilik geliştirici ekibinin teknik liderliğini yapıyorum. CI/CD pipeline'ları kurma ve DevOps süreçlerine katkı sağlama. Code review ve mentörlük süreçlerini yönetme.",
      achievements: [
        "Ana ürünün performansını %40 artırdım",
        "3 yeni ekip üyesine mentorluk yaptım",
        "Şirket içi component library oluşturdum",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Digital Agency",
      period: "2021 - 2023",
      description:
        "E-ticaret platformları ve SaaS uygulamaları geliştirme. RESTful ve GraphQL API tasarımı ve implementasyonu. PostgreSQL ve MongoDB ile veritabanı yönetimi. Stripe ve PayPal ödeme entegrasyonları. Real-time özellikler için Socket.io implementasyonu.",
      achievements: [
        "15+ müşteri projesi başarıyla teslim ettim",
        "E-ticaret platformunda %60 daha hızlı checkout süreci sağladım",
        "Otomatik test coverage'ı %80'e çıkardım",
      ],
    },
    {
      title: "Frontend Developer",
      company: "StartUp Inc.",
      period: "2019 - 2021",
      description:
        "React ve modern JavaScript framework'leri ile responsive web arayüzleri geliştirme. Redux ve Context API ile state yönetimi. Tailwind CSS ve styled-components kullanarak component library oluşturma. Jest ve React Testing Library ile unit ve integration testleri yazma. Figma tasarımlarını pixel-perfect şekilde kodlama.",
      achievements: [
        "Şirketin ilk design system'ini oluşturdum",
        "Mobile-first yaklaşımla 20+ responsive sayfa geliştirdim",
        "Webpack konfigürasyonunu optimize ederek build süresini %50 azalttım",
      ],
    },
  ];

  const education = [
    {
      degree: "Bilgisayar Mühendisliği, Lisans",
      school: "İstanbul Teknik Üniversitesi",
      period: "2015 - 2019",
      gpa: "3.65/4.00",
      details: [
        "Veri Yapıları ve Algoritmalar - En Yüksek Derece",
        "Web Teknolojileri Uzmanlık Sertifikası",
        "Bölüm İkinciliği",
      ],
    },
  ];

  const certifications = [
    {
      name: "AWS Certified Solutions Architect - Associate",
      issuer: "Amazon Web Services",
      date: "2024",
    },
    {
      name: "MongoDB Certified Developer Associate",
      issuer: "MongoDB University",
      date: "2023",
    },
    {
      name: "React Advanced Patterns & Best Practices",
      issuer: "Frontend Masters",
      date: "2023",
    },
    {
      name: "Node.js Professional Certification",
      issuer: "OpenJS Foundation",
      date: "2022",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Problem Çözücü",
      description:
        "Karmaşık problemleri analiz edip, en etkili ve sürdürülebilir çözümleri üretmeyi seviyorum.",
    },
    {
      icon: Heart,
      title: "Kullanıcı Odaklı",
      description:
        "Her projede kullanıcı deneyimini ön planda tutarak, insanların sevdiği ürünler yaratıyorum.",
    },
    {
      icon: Coffee,
      title: "Sürekli Öğrenen",
      description:
        "Teknoloji hızla değişiyor ve ben de her gün yeni şeyler öğrenmeye devam ediyorum.",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Hakkımda</h1>
          <p className="text-xl text-gray-400">
            Yazılım geliştirme tutkusuyla dolu bir mühendis
          </p>
        </motion.div>

        {/* About Me */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="text-blue-500" size={24} />
              <h2 className="text-2xl font-semibold">Hikayem</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              <p>
                Merhaba! Ben Yusuf Bozan, 7+ yıllık profesyonel deneyime sahip
                bir yazılım mühendisiyim. Yazılıma olan ilgim lise yıllarında,
                ilk HTML sayfamı oluşturduğumda başladı. O günden beri
                teknolojiye olan tutkum hiç azalmadı, aksine her geçen gün daha
                da arttı.
              </p>
              <p>
                İstanbul Teknik Üniversitesi Bilgisayar Mühendisliği
                bölümünden mezun olduktan sonra, kariyerime frontend developer
                olarak başladım. React ekosistemini keşfettiğimde, modern web
                geliştirmenin gücünü ve esnekliğini ilk elden deneyimledim. Zamanla
                kendimi geliştirerek full-stack developer haline geldim ve
                şu anda hem frontend hem de backend tarafında uzmanlaşmış
                durumdayım.
              </p>
              <p>
                Kod yazmaktan çok daha fazlasını yapıyorum; kullanıcıların
                problemlerini anlıyor, en iyi çözümü tasarlıyor ve hayata
                geçiriyorum. Temiz kod, en iyi pratikler, test-driven
                development ve sürekli öğrenme benim temel prensiplerim.
              </p>
              <p>
                Boş zamanlarımda açık kaynak projelere katkıda bulunuyor,
                teknik blog yazıları yazıyor ve junior developer'lara
                mentorluk yapıyorum. Teknoloji topluluğuna geri vermeye
                inanıyorum.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center">Değerlerim</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-blue-500" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="text-purple-500" size={24} />
            <h2 className="text-2xl font-semibold">İş Deneyimi</h2>
          </div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-gray-300 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 text-sm mt-2 sm:mt-0">{exp.period}</span>
                </div>
                <p className="text-gray-400 mb-4">{exp.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-300">Başarılar:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-gray-400 text-sm">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="text-green-500" size={24} />
            <h2 className="text-2xl font-semibold">Eğitim</h2>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-green-500 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-300 font-medium">{edu.school}</p>
                  </div>
                  <span className="text-gray-400 text-sm mt-2 sm:mt-0">{edu.period}</span>
                </div>
                <p className="text-gray-400 mb-3">Ortalama: {edu.gpa}</p>
                <div className="space-y-1">
                  {edu.details.map((detail, i) => (
                    <p key={i} className="text-gray-400 text-sm">
                      • {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Certifications */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="text-yellow-500" size={24} />
            <h2 className="text-2xl font-semibold">Sertifikalar & Başarılar</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 hover:border-yellow-500 transition-colors"
              >
                <h3 className="text-gray-200 font-semibold mb-2">{cert.name}</h3>
                <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                <p className="text-gray-500 text-xs">{cert.date}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}