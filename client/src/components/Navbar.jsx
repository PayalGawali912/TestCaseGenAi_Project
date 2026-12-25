// import React from 'react';

// const Navbar = () => {
//     return (
//         <header className="sticky top-0 z-50 w-full bg-[#161424] border-b border-[#262338]">
//             {/* Full width container with larger horizontal and vertical padding */}
//             <nav className="w-full flex justify-between items-center px-10 py-6">
                
//                 {/* Brand / Logo */}
//                 <div className="text-2xl font-bold tracking-tight">
//                     <a href="/" className="text-white hover:text-white no-underline flex items-center gap-1">
//                         TestGen<span className="text-[#CCFF00]">AI</span>
//                     </a>
//                 </div>

//                 {/* Navigation Links - Bigger text and wider gap */}
//                 <div className="hidden md:flex items-center gap-12">
//                     <a href="/" className="text-[#A1A0AE] hover:text-[#CCFF00] text-base font-medium transition-colors duration-200 no-underline">Home</a>
//                     <a href="/upload" className="text-[#A1A0AE] hover:text-[#CCFF00] text-base font-medium transition-colors duration-200 no-underline">Upload BRD</a>
//                     <a href="/test-cases" className="text-[#A1A0AE] hover:text-[#CCFF00] text-base font-medium transition-colors duration-200 no-underline">Test Cases</a>
//                     <a href="/history" className="text-[#A1A0AE] hover:text-[#CCFF00] text-base font-medium transition-colors duration-200 no-underline">History</a>
//                 </div>

//                 {/* Action Buttons - Larger buttons */}
//                 <div className="flex items-center gap-5">
//                     <a 
//                         href="/login" 
//                         className="text-white bg-transparent border border-[#262338] px-6 py-3 rounded-lg text-base font-medium hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all duration-200 no-underline"
//                     >
//                         Login
//                     </a>
//                     <a 
//                         href="/register" 
//                         className="bg-[#CCFF00] text-[#0A0910] px-6 py-3 rounded-lg text-base font-bold hover:bg-[#B3E600] hover:shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all duration-200 no-underline"
//                     >
//                         Get Started
//                     </a>
//                 </div>

//             </nav>
//         </header>
//     );
// };

// export default Navbar;

import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#161424] border-b border-[#302D42] shadow-lg">
      
      <nav className="w-full min-h-[82px] flex justify-between items-center px-5 md:px-10 lg:px-16 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl md:text-3xl font-extrabold tracking-tight text-white no-underline"
        >
          TestGen<span className="text-[#CCFF00]">AI</span>
          <span className="block text-[9px] md:text-[10px] tracking-[3px] text-[#9693A8] font-medium">
            SMART TEST GENERATION
          </span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-9">
          {[
            { name: 'Home', path: '/' },
            { name: 'Upload BRD', path: '/upload' },
            {name : "Requirements" , path :"/requirements"},
            { name: 'Test Cases', path: '/test-cases' },
            { name: 'History', path: '/history' },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium no-underline transition-colors duration-200 ${
                  isActive
                    ? 'text-[#CCFF00]'
                    : 'text-[#B5B3C3] hover:text-[#CCFF00]'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="hidden sm:block px-5 py-2.5 rounded-lg border border-[#464257] text-white text-sm font-semibold no-underline hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="px-4 md:px-6 py-2.5 rounded-lg bg-[#CCFF00] text-[#101010] text-sm font-bold no-underline hover:bg-[#B8E600] hover:shadow-[0_0_18px_rgba(204,255,0,0.25)] transition-all"
          >
            Get Started
          </NavLink>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
