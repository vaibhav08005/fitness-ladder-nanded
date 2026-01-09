import React from 'react';

const Footer: React.FC = () => {
  const handleNotImplemented = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Will update for you");
  };

  return (
    <footer className="bg-black px-6 py-24 text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-8">
            <h2 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter">
              CLIMB <br/>THE <span className="text-sanctum-orange">LADDER</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-2 gap-12 md:gap-24 text-sm tracking-widest uppercase text-white/60">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold">Connect</h4>
              <a href="https://instagram.com/fitness_ladder" className="hover:text-sanctum-orange transition-colors">Instagram</a>
              <a href="#" onClick={handleNotImplemented} className="hover:text-sanctum-orange transition-colors">Facebook</a>
              <a href="mailto:fitnessladder.ned@gmail.com" className="hover:text-sanctum-orange transition-colors">Email</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold">Gym</h4>
              <a href="#locations" className="hover:text-sanctum-orange transition-colors">Location</a>
              <a href="#disciplines" className="hover:text-sanctum-orange transition-colors">Facilities</a>
              <a href="#" onClick={handleNotImplemented} className="hover:text-sanctum-orange transition-colors">Join</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/30 uppercase tracking-widest">
            © 2025 Fitness Ladder. Est 2017.
          </p>
          <p className="text-xs text-white/30 uppercase tracking-widest">
            Khadakpura, Nanded, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;