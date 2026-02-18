import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "yusuf.bozan@example.com",
      description: "En hızlı yanıt için email gönderin",
      color: "blue",
    },
    {
      icon: Phone,
      title: "Telefon",
      value: "+90 555 123 45 67",
      description: "Mesai saatleri içinde ulaşabilirsiniz",
      color: "purple",
    },
    {
      icon: MapPin,
      title: "Konum",
      value: "İstanbul, Türkiye",
      description: "Remote çalışmaya açığım",
      color: "green",
    },
  ];

  const quickContacts = [
    {
      platform: "LinkedIn",
      handle: "@yusufbozan",
      color: "from-blue-600 to-blue-700",
    },
    {
      platform: "GitHub",
      handle: "@yusufbozan",
      color: "from-gray-700 to-gray-800",
    },
    {
      platform: "Twitter",
      handle: "@yusufbozan",
      color: "from-sky-500 to-sky-600",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">İletişim</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Bir projeniz mi var? İş birliği yapmak mı istiyorsunuz? Ya da sadece
            merhaba demek mi? Benimle iletişime geçmekten çekinmeyin!
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-xl p-6 text-center">
            <Clock className="text-blue-500 mx-auto mb-3" size={32} />
            <div className="text-2xl font-bold text-white mb-1">24 Saat</div>
            <div className="text-gray-400 text-sm">Ortalama Yanıt Süresi</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-xl p-6 text-center">
            <MessageCircle className="text-purple-500 mx-auto mb-3" size={32} />
            <div className="text-2xl font-bold text-white mb-1">100+</div>
            <div className="text-gray-400 text-sm">Başarılı Görüşme</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-xl p-6 text-center">
            <Send className="text-green-500 mx-auto mb-3" size={32} />
            <div className="text-2xl font-bold text-white mb-1">%95</div>
            <div className="text-gray-400 text-sm">Müşteri Memnuniyeti</div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info - Sol Taraf */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-semibold mb-6">İletişim Bilgileri</h2>
            <p className="text-gray-400 mb-8">
              Herhangi bir projeniz, iş teklifiniz veya sadece merhaba demek
              için benimle iletişime geçebilirsiniz. Freelance projeler,
              danışmanlık hizmetleri ve tam zamanlı iş fırsatlarına açığım.
            </p>

            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                const colorClass = `${method.color}-500`;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-${method.color}-500/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`text-${colorClass}`} size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{method.title}</h3>
                      <p className="text-blue-400 mb-1">{method.value}</p>
                      <p className="text-gray-500 text-sm">{method.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Social Links */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4">Sosyal Medya</h3>
              <div className="space-y-3">
                {quickContacts.map((contact, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`block p-4 bg-gradient-to-r ${contact.color} rounded-lg hover:shadow-lg transition-all transform hover:scale-105`}
                  >
                    <div className="flex items-center justify-between text-white">
                      <span className="font-semibold">{contact.platform}</span>
                      <span className="text-sm opacity-90">{contact.handle}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Clock size={18} className="text-blue-500" />
                Çalışma Saatleri
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Pazartesi - Cuma</span>
                  <span className="text-gray-300">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Cumartesi</span>
                  <span className="text-gray-300">10:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Pazar</span>
                  <span className="text-gray-300">Kapalı (Email aktif)</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700">
                <p className="text-xs text-gray-500">
                  * Acil durumlar için her zaman email ile ulaşabilirsiniz
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form - Sağ Taraf */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-slate-800/50 rounded-xl p-8 border border-slate-700"
            >
              <h2 className="text-2xl font-semibold mb-2">Mesaj Gönderin</h2>
              <p className="text-gray-400 text-sm mb-6">
                Formu doldurun, en kısa sürede size geri dönüş yapacağım
              </p>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    İsim Soyisim *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Adınız Soyadınız"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email Adresi *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="ornek@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-2"
                  >
                    Konu *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="Örn: Web Projesi Teklifi"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Mesajınız *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                    placeholder="Projeniz veya fikriniz hakkında detaylı bilgi verin..."
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Minimum 50 karakter
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-green-500 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  {submitted ? (
                    <>
                      <span>✓</span>
                      Mesaj Gönderildi!
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Mesajı Gönder
                    </>
                  )}
                </button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg"
                  >
                    <p className="text-green-400 text-sm text-center">
                      ✓ Mesajınız başarıyla gönderildi! En kısa sürede size geri
                      dönüş yapacağım. Genellikle 24 saat içinde yanıt veriyorum.
                    </p>
                  </motion.div>
                )}
              </div>
            </form>

            {/* Additional Info */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                <h4 className="font-semibold text-sm mb-2 text-blue-400">
                  Freelance Projeler
                </h4>
                <p className="text-gray-400 text-xs">
                  Web geliştirme, danışmanlık ve teknik destek hizmetleri
                  sunuyorum.
                </p>
              </div>
              <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                <h4 className="font-semibold text-sm mb-2 text-purple-400">
                  Tam Zamanlı Fırsatlar
                </h4>
                <p className="text-gray-400 text-xs">
                  İlginç projelere sahip şirketlerden tekliflere açığım.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}