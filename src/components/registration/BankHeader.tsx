interface BankHeaderProps {
  selectedBank: 'axis' | 'hdfc' | '';
}

const professionalImage = 'https://media.istockphoto.com/id/588377630/photo/businesswoman.jpg?s=612x612&w=0&k=20&c=M5sKfMXYSLuibiP8S0-v9PY94u4hhQjQbqqky71l5eU=';

const bankConfig = {
  axis: {
    name: 'Axis Bank',
    program: 'Axis Bank Career Programme',
    tagline: 'Banking career as a Virtual Relationship Manager',
    primaryColor: '#97144D', // Axis Bank maroon
    logoUrl: 'https://www.axisbank.com/assets/images/logo.png',
  },
  hdfc: {
    name: 'HDFC Bank',
    program: 'HDFC Bank Career Programme',
    tagline: 'Banking career as a Virtual Relationship Manager',
    primaryColor: '#004C8F', // HDFC Bank blue
    logoUrl: 'https://s7ap1.scene7.com/is/content/hdfcbankPWS/hdfc-bank-logo?fmt=webp',
  },
};

const BankHeader = ({ selectedBank }: BankHeaderProps) => {
  if (!selectedBank) return null;

  const bank = bankConfig[selectedBank];

  return (
    <header 
      className="relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${bank.primaryColor}15 0%, white 50%, ${bank.primaryColor}05 100%)` 
      }}
    >
      <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
          {/* Left Content */}
          <div className="flex-1 space-y-3 md:space-y-4">
            {/* Bank Logo */}
            <div className="flex items-center gap-2 md:gap-3">
              <div 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg"
                style={{ backgroundColor: bank.primaryColor }}
              >
                {selectedBank === 'axis' ? 'AB' : 'HB'}
              </div>
              <span 
                className="text-xs md:text-sm font-semibold"
                style={{ color: bank.primaryColor }}
              >
                {bank.name}
              </span>
            </div>

            {/* Program Title */}
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground font-heading leading-tight">
                {bank.program}
              </h1>
              <p className="text-muted-foreground mt-1.5 md:mt-2 text-sm md:text-base lg:text-lg">
                {bank.tagline}
              </p>
            </div>
          </div>

          {/* Right Image - Hidden on mobile, visible from sm breakpoint (640px) and up */}
          <div className="hidden sm:flex flex-shrink-0 justify-center md:justify-end w-full md:w-auto">
            <div className="relative w-52 h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 overflow-hidden">
              
              {/* Background Circle */}
             

              {/* Image */}
              <img
                src={professionalImage}
                alt="Banking Professional"
                className="relative z-10 w-full h-full object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default BankHeader;