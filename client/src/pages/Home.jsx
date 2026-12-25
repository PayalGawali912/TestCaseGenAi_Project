// import React from 'react'

// const Home = () => {
//     return (
//         <div>
//             <h1>Welcome to TestGenAI</h1>

//             <p>
//                 AI-Based Test Case Generation Tool from Business
//                 Requirement Documents.
//             </p>

//             <p>
//                 Generate test cases automatically from your BRD
//                 using Artificial Intelligence.
//             </p>

//             <button>Upload BRD</button>
//         </div>
//     )
// }

// export default Home


import { Link } from 'react-router';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#100F1B] text-white">

    <section className="min-h-[650px] flex items-center justify-center px-6 md:px-12 lg:px-20 py-16">
        
        {/* <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center"> */}
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div>
            <p className="inline-block text-sm text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/30 px-4 py-2 rounded-full mb-6">
              AI Powered Testing Platform
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Welcome to
              <span className="block text-[#CCFF00]">
                TestGenAI
              </span>
            </h1>

            <p className="text-lg text-[#A1A0AE] leading-8 mb-5">
              AI-Based Test Case Generation Tool from Business
              Requirement Documents.
            </p>

            <p className="text-[#A1A0AE] leading-7 mb-8">
              Generate test cases automatically from your BRD
              using Artificial Intelligence. Save time and simplify
              your software testing process.
            </p>

            <Link
              to="/upload"
              className="inline-block bg-[#CCFF00] text-[#101010] font-bold px-8 py-4 rounded-lg no-underline hover:bg-[#B8E600] transition-all"
            >
              Upload BRD →
            </Link>
          </div>

          {/* Right Content */}
          {/* <div className="bg-[#1B192A] border border-[#302D42] rounded-2xl p-8 shadow-2xl"> */}
          <div className="w-full max-w-[520px] mx-auto bg-[#1B192A] border border-[#302D42] rounded-2xl p-6 md:p-8 shadow-2xl">

            <h2 className=" font-bold mb-7">
              How TestGenAI Works
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4 bg-[#252337] p-5 md:p-6 rounded-xl min-h-[90px]">
                <span className="text-[#CCFF00] font-bold text-2xl">01</span>
                <div>
                  <h3 className="font-semibold">Upload BRD</h3>
                  <p className="text-sm text-[#A1A0AE]">Upload your requirement document</p>
                </div>
              </div>

              <div className="flex justify-center text-[#CCFF00] text-xl">↓</div>

              <div className="flex items-center gap-4 bg-[#252337] p-5 md:p-6 rounded-xl min-h-[90px]">
                <span className="text-[#CCFF00] font-bold text-2xl">02</span>
                <div>
                  <h3 className="font-semibold bg-[#252337] p-5 md:p-6 rounded-xl min-h-[90px] flex items-center">Analyze Requirements</h3>
                  <p className="text-sm text-[#A1A0AE]">Identify functional requirements</p>
                </div>
              </div>

              <div className="flex justify-center text-[#CCFF00] text-xl">↓</div>

              <div className="flex items-center gap-4 bg-[#252337] p-5 md:p-6 rounded-xl min-h-[90px]">
                <span className="text-[#CCFF00] font-bold text-2xl">03</span>
                <div>
                  <h3 className="font-semibold">Generate Test Cases</h3>
                  <p className="text-sm text-[#A1A0AE] ">Get AI-generated test cases</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
   
<section className="w-full bg-[#161424] px-4 md:px-8 lg:px-12 py-24">

 
    <div className="w-full max-w-none mx-auto">

    {/* Heading */}
    <div className="text-center mb-16">
      <p className="text-[#CCFF00] font-semibold mb-3 tracking-widest">
        FEATURES
      </p>

      <h2 className="text-3xl md:text-4xl font-bold">
        Smarter Testing with AI
      </h2>
    </div>

    {/* Feature Cards */}
   
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">

      {/* Card 1 */}
      <div className="w-full min-h-[250px] bg-[#1B192A] border border-[#302D42] p-8 md:p-10 rounded-2xl hover:border-[#CCFF00]/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-center">

        <div className="text-4xl mb-6">🤖</div>

        <h3 className="text-xl md:text-2xl font-bold mb-4">
          AI Test Generation
        </h3>

        <p className="text-[#A1A0AE] leading-7">
          Generate test cases automatically from business requirements
          using Artificial Intelligence.
        </p>

      </div>

      {/* Card 2 */}
      <div className="w-full min-h-[250px] bg-[#1B192A] border border-[#302D42] p-8 md:p-10 rounded-2xl hover:border-[#CCFF00]/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-center">

        <div className="text-4xl mb-6">📄</div>

        <h3 className="text-xl md:text-2xl font-bold mb-4">
          BRD Analysis
        </h3>

        <p className="text-[#A1A0AE] leading-7">
          Analyze your Business Requirement Document and identify
          important functional requirements.
        </p>

      </div>

      {/* Card 3 */}
      <div className="w-full min-h-[250px] bg-[#1B192A] border border-[#302D42] p-8 md:p-10 rounded-2xl hover:border-[#CCFF00]/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-center">

        <div className="text-4xl mb-6">📊</div>

        <h3 className="text-xl md:text-2xl font-bold mb-4">
          Structured Test Cases
        </h3>

        <p className="text-[#A1A0AE] leading-7">
          Get organized test cases with test steps and expected
          results for better testing.
        </p>

      </div>

    </div>
  </div>
</section>


    </div>
  );
};

export default Home;
