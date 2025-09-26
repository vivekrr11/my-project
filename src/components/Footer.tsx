export const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">CellStart</h3>
            <p className="text-blue-200 mb-4">
              Unlocking cellular potential with scientifically-backed NAD+ supplementation.
            </p>
            <div className="text-sm text-blue-300">
              ChronoNAD+ - Your Cellular Fuel
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">ChronoNAD+</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scientific Research</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clinical Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">About CellStart</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-300 text-sm">
          <p>&copy; 2025 CellStart. All rights reserved. | This product has not been evaluated by the FDA.</p>
        </div>
      </div>
    </footer>
  );
};