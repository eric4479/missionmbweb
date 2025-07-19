const Logo = () => {
  return (
    <div className="flex items-center">
      {/* Logo icon with no text */}
      <svg 
        width="40" 
        height="40" 
        viewBox="0 0 60 50" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="logo-icon mr-2"
      >
        <path 
          d="M28.5 5L5 20V40H52V20L28.5 5Z" 
          fill="#13315C" 
          stroke="white" 
          strokeWidth="2" 
        />
        <path 
          d="M29 15L15 24V40H43V24L29 15Z" 
          fill="#134074" 
          stroke="white" 
          strokeWidth="2" 
        />
      </svg>
      
      {/* Text "Mission Metal Buildings" on one line */}
      <div className="flex">
        <span className="text-sm font-bold tracking-wide text-white">Mission Metal Buildings</span>
      </div>
    </div>
  );
};

export default Logo;
