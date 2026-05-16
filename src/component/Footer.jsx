import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-4 sm:px-6 md:px-10 py-6 mt-10">
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left */}
        <p className="text-sm sm:text-base text-center md:text-left">
          © 2026 MyMusic App. All rights reserved.
        </p>

        {/* Right Links */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm sm:text-base text-center">
          <a href="#" className="hover:text-gray-300">Privacy</a>
          <a href="#" className="hover:text-gray-300">Terms</a>
          <a href="#" className="hover:text-gray-300">Contact</a>
        </div>

      </div>

    </footer>
  );
};

export default Footer;