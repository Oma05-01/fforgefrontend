import { BsFillPatchCheckFill } from "react-icons/bs";
import { Link } from "react-router-dom"; 

function SuccessPage() {
  return (
    <section className="bg-[#0A0705] min-h-screen flex flex-col justify-center items-center bg-[radial-gradient(150%_35%_at_45%_2%,_rgba(60,22,11,0.90)_45%,_rgba(146,64,14,0.15)_60%,_transparent_90%)] p-4">
      
      {/* The Success Card */}
      <div className="relative w-full max-w-md bg-[#111111] border border-[#262626] rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-center items-center text-center p-10 gap-y-4 overflow-hidden">
        
        {/* Subtle Background Glow inside the card */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-green-500/20 blur-[80px] rounded-full pointer-events-none"></div>

        {/* Icon Container with Pulse Animation */}
        <div className="relative flex items-center justify-center w-32 h-32 mb-2 rounded-full bg-green-500/10 animate-pulse">
          <BsFillPatchCheckFill className="text-[90px] text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
        </div>
        
        {/* Headings */}
        <h3 className="text-[28px] lg:text-[32px] font-[700] text-white tracking-tight z-10">
          Payment Successful!
        </h3>
        
        {/* Message */}
        <p className="text-[15px] text-[#a3a3a3] leading-relaxed px-2 z-10">
          Welcome to the cohort. Kindly check your email for the next steps regarding your registration and onboarding.
        </p>

        {/* Action Button */}
        <Link 
          to="/" 
          className="mt-6 w-full text-center text-[16px] font-[700] py-[16px] rounded-[24px] bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 z-10"
        >
          Return to Homepage
        </Link>

      </div>

    </section>
  );
}

export default SuccessPage;