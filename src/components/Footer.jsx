const Footer = () => (
  <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white py-12 mt-20">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
      <div>
        <h3 className="text-2xl font-bold mb-4">SUBLIMAR</h3>
        <p className="text-purple-200">Personalización profesional con sublimación de alta calidad.</p>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-4">Contacto</h4>
        <p>📱 WhatsApp: +54 9 11 1234-5678</p>
        <p>📍 Buenos Aires, Argentina</p>
        <p>📧 info@sublimar.com</p>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-4">Sigue</h4>
        <div className="flex space-x-4">
          <a href="#" className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700">IG</a>
          <a href="#" className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700">WA</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;