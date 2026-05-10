import { Link } from 'react-router';
import svgPaths from "./svg-1eschnoeof";
import imgGeminiGeneratedImageNmcpmxnmcpmxnmcp1 from "./bc023b34c328d6eec10d8d3f68ad1712d11b2293.png";
import img0D336E1A20874Da9Ba636978Fb662D201 from "./5e88f09dc11d99415ff7d04bff6ead37196950df.png";
import img77Ad26B59Bd143D8Ae285B6C08Bb48Ab1 from "./41f2bd4d1b7c7fd1f851e37c794d9eb4ea1b48ff.png";

function Slot() {
  return (
    <div className="flex gap-[80px] items-center relative" data-name="Slot">
      <div className="flex gap-[15px] items-center relative">
        <Link to="/features" className="flex items-center justify-center p-[8px] rounded-[8px] hover:bg-black/5 transition-colors">
          <p className="text-[#2c2c2c] text-[16px]">Features</p>
        </Link>
        <Link to="/how-it-works" className="flex items-center justify-center p-[8px] rounded-[8px] hover:bg-black/5 transition-colors">
          <p className="text-[#2c2c2c] text-[16px]">How it works</p>
        </Link>
        <Link to="/pricing" className="flex items-center justify-center p-[8px] rounded-[8px] hover:bg-black/5 transition-colors">
          <p className="text-[#2c2c2c] text-[16px]">Pricing</p>
        </Link>
      </div>
      <div className="flex gap-[15px] items-center relative">
        <Link to="/login" className="flex items-center justify-center p-[8px] rounded-[8px] cursor-pointer transition-colors hover:bg-black/5">
          <p className="text-[#2c2c2c] text-[16px]">Login</p>
        </Link>
        <Link to="/login" className="bg-[#1f468a] flex items-center justify-center p-[8px] px-4 rounded-[8px] cursor-pointer transition-colors hover:bg-[#153468]">
          <p className="text-[#f5f5f5] text-[16px]">Get started</p>
        </Link>
      </div>
    </div>
  );
}

function SubHeader() {
  return (
    <div className="flex flex-col items-start w-full" data-name="Sub Header">
      <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">
        <span className="text-[#1f468a] block">Bridge the Gap</span>
        From First Hello to Final Payment<br/>
        Fully <span className="text-[#1f468a]">Autonomous</span>
      </h1>
    </div>
  );
}

function MainHeader() {
  return (
    <div className="flex flex-col gap-6 items-start w-full" data-name="Main Header">
      <SubHeader />
      <p className="text-gray-600 font-light text-base md:text-lg max-w-xl">{`The intelligent bridge connecting your ERPNext "Brain" with AI "Hands" to automate your sales, operations, and finances simultaneously.`}</p>
    </div>
  );
}

function TextSection() {
  return (
    <div className="flex flex-col gap-8 items-start justify-center w-full md:w-1/2" data-name="Text Section">
      <MainHeader />
      <div className="flex items-start w-full" data-name="Buttons">
        <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto" data-name="Button Group">
          <button className="bg-[#1f468a] hover:bg-[#153468] transition-colors w-full sm:w-auto rounded-xl shadow-md text-white font-medium px-8 py-3" data-name="Button">
            Get Started
          </button>
          <button className="bg-white/50 border border-[#1f468a]/30 hover:bg-white/80 transition-colors w-full sm:w-auto rounded-xl shadow-sm text-gray-800 font-medium px-8 py-3" data-name="Button">
            Know more
          </button>
        </div>
      </div>
    </div>
  );
}

function ImageSection() {
  return (
    <div className="flex items-center justify-center w-full md:w-1/2 p-4" data-name="Image Section">
      <img alt="Hero Illustration" className="w-full max-w-lg object-contain shadow-xl rounded-2xl" src={imgGeminiGeneratedImageNmcpmxnmcpmxnmcp1} />
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-7xl mx-auto px-4 md:px-8" data-name="Header Section">
      <TextSection />
      <ImageSection />
    </div>
  );
}

function FeatureIcon() {
  return (
    <div className="h-[52.52px] relative shrink-0 w-[42.524px]" data-name="Feature Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.5236 52.5197">
        <g clipPath="url(#clip0_1_586)" id="Feature Icon">
          <path d={svgPaths.p3430c780} fill="var(--fill-0, #1F468A)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_586">
            <rect fill="white" height="52.5197" width="42.5236" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Feature() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] h-[162px] items-center overflow-clip py-[30px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <FeatureIcon />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] leading-[1.14] not-italic relative shrink-0 text-[#1f468a] text-[20px] text-center w-[118px]">Smart CRM</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function FeatureIcon1() {
  return (
    <div className="h-[33.756px] relative shrink-0 w-[40.004px]" data-name="Feature Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.0039 33.7565">
        <g clipPath="url(#clip0_1_591)" id="Feature Icon">
          <path d={svgPaths.pcf89400} fill="var(--fill-0, #1F468A)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_591">
            <rect fill="white" height="33.7565" width="40.0039" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Feature1() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] h-[162px] items-center overflow-clip py-[30px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <FeatureIcon1 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.14] not-italic relative shrink-0 text-[#1f468a] text-[20px] text-center w-[139px]">Autonomous Projects</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function FeatureIcon2() {
  return (
    <div className="h-[45px] relative shrink-0 w-[35px]" data-name="Feature Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 45">
        <g clipPath="url(#clip0_1_577)" id="Feature Icon">
          <path d={svgPaths.p3efb8100} id="Vector" stroke="var(--stroke-0, #1F468A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.75" />
        </g>
        <defs>
          <clipPath id="clip0_1_577">
            <rect fill="white" height="45" width="35" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Feature2() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] h-[162px] items-center overflow-clip py-[30px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <FeatureIcon2 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.14] not-italic relative shrink-0 text-[#1f468a] text-[20px] text-center w-[118px]">Smart Invoicing</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function FeatureIcon3() {
  return (
    <div className="h-[40px] relative shrink-0 w-[60px]" data-name="Feature Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 40">
        <g id="Feature Icon">
          <path d={svgPaths.p334da080} fill="var(--fill-0, #1F468A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Feature3() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] h-[162px] items-center overflow-clip py-[30px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <FeatureIcon3 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.14] not-italic relative shrink-0 text-[#1f468a] text-[20px] text-center w-[118px]">Payment Matching</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function FeaturesSection() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 w-full max-w-7xl mx-auto px-4 py-12" data-name="Features Section">
      <Feature />
      <Feature1 />
      <Feature2 />
      <Feature3 />
    </div>
  );
}

function DiagramSection() {
  return (
    <div className="flex items-center justify-center w-full max-w-6xl mx-auto px-4 py-12" data-name="Diagram Section">
      <div className="relative w-full rounded-3xl shadow-2xl overflow-hidden" data-name="Diagram Image Wrapper">
        <img alt="Workflow Diagram" className="w-full h-auto object-cover" src={img0D336E1A20874Da9Ba636978Fb662D201} />
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_2px_8.4px_5px_rgba(31,70,138,0.3)] pointer-events-none" />
      </div>
    </div>
  );
}

function ImpactFeature() {
  return (
    <div className="content-stretch flex flex-col gap-[25px] h-[212px] items-center overflow-clip px-[25px] py-[42px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Impact Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <div className="relative shrink-0 size-[48.818px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8182 48.8182">
          <path d={svgPaths.p1359f800} fill="var(--fill-0, #1F468A)" id="Vector" />
        </svg>
      </div>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[#1f468a] text-[24px] text-center w-[min-content]">Increased Efficiency</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function ImpactFeature1() {
  return (
    <div className="content-stretch flex flex-col gap-[25px] h-[212px] items-center overflow-clip px-[25px] py-[42px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Impact Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <div className="h-[43.394px] relative shrink-0 w-[59.667px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.6667 43.3939">
          <path d={svgPaths.p22bcdd00} fill="var(--fill-0, #1F468A)" id="Vector" />
        </svg>
      </div>
      <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] min-w-full not-italic relative shrink-0 text-[#1f468a] text-[24px] text-center w-[min-content] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">Time</p>
        <p className="leading-[normal]">{` Saving`}</p>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function ImpactIcons() {
  return (
    <div className="h-[61.023px] relative shrink-0 w-[61.025px]" data-name="Impact Icons">
      <div className="absolute inset-[-3.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65.0934 65.0914">
          <g id="Impact Icons">
            <path d={svgPaths.pf96deb0} id="Vector" stroke="var(--stroke-0, #1F468A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.06818" />
            <path d={svgPaths.p20ed6d00} id="Vector_2" stroke="var(--stroke-0, #1F468A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.06818" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[67.025px]" data-name="Frame">
      <ImpactIcons />
    </div>
  );
}

function ImpactFeature2() {
  return (
    <div className="content-stretch flex flex-col gap-[25px] h-[212px] items-center overflow-clip px-[25px] py-[33px] relative rounded-[25px] shadow-[4px_7px_10.1px_3px_rgba(31,70,138,0.35)] shrink-0 w-[222px]" data-name="Impact Feature">
      <div aria-hidden="true" className="absolute bg-[#fafdff] inset-0 pointer-events-none rounded-[25px]" />
      <Frame />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f468a] text-[24px] text-center w-[192px]">Enhanced Client Experience</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function ImpactFeatureGroup() {
  return (
    <div className="flex flex-wrap justify-center gap-6" data-name="Impact Feature Group">
      <ImpactFeature />
      <ImpactFeature1 />
      <ImpactFeature2 />
    </div>
  );
}

function GaugeHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center leading-[normal] not-italic relative shrink-0 text-center whitespace-nowrap" data-name="Gauge Header">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#1f468a] text-[24px]">Real-time Efficiency Gauge</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[20px] text-[rgba(12,30,61,0.66)]">Tract business and saving time instantly</p>
    </div>
  );
}

function EfficiencyGauge() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col gap-[52px] items-center relative shrink-0" data-name="Efficiency Gauge">
      <GaugeHeader />
      <div className="h-[212px] relative rounded-[25px] shrink-0 w-[253px]" data-name="77ad26b5-9bd1-43d8-ae28-5b6c08bb48ab 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[25px]">
          <img alt="" className="absolute h-[179.74%] left-[-87.37%] max-w-none top-[-51.45%] w-[275.27%]" src={img77Ad26B59Bd143D8Ae285B6C08Bb48Ab1} />
        </div>
      </div>
    </div>
  );
}

function EfficiencyContent() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center py-8 px-6 relative rounded-3xl shadow-lg bg-[#fafdff] w-full" data-name="Efficiency Content">
      <EfficiencyGauge />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function TimeSavingFeature() {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-lg" data-name="Time Saving Feature">
      <EfficiencyContent />
    </div>
  );
}

function ImpactFeatures() {
  return (
    <div className="relative w-full z-10" data-name="Impact Features">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
        <ImpactFeatureGroup />
        <TimeSavingFeature />
      </div>
    </div>
  );
}

function ImpactContent() {
  return (
    <div className="flex flex-col gap-10 items-center justify-center py-12 px-6 relative rounded-3xl shadow-xl w-full" data-name="Impact Content">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-3xl" style={{ backgroundImage: "linear-gradient(74.954deg, rgb(225, 242, 249) 0.44264%, rgb(183, 229, 246) 43.068%, rgb(165, 210, 230) 64.554%, rgb(222, 238, 251) 99.557%)" }} />
      <h2 className="font-bold text-3xl md:text-4xl text-[#1f468a] relative z-10 text-center">
        Business Impact
      </h2>
      <ImpactFeatures />
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_14px_1px_rgba(191,204,227,0.3)]" />
    </div>
  );
}

function ImpactSection() {
  return (
    <div className="flex items-center justify-center w-full max-w-7xl mx-auto px-4 md:px-8 py-12" data-name="Impact Section">
      <ImpactContent />
    </div>
  );
}

function CallToActionText() {
  return (
    <div className="flex flex-col gap-4 items-center text-[#1f468a] text-center" data-name="Call to Action Text">
      <p className="font-bold text-3xl md:text-5xl">Scale Smart. Scale Bridgely</p>
      <p className="font-normal text-lg md:text-2xl text-[#1f468a]/80 max-w-2xl">Connect your systems, automate your workflow, and grow your business today.</p>
    </div>
  );
}

function Button() {
  return (
    <button className="bg-[#1f468a] hover:bg-[#153468] transition-colors rounded-2xl shadow-lg px-12 py-4" data-name="Button">
      <p className="font-medium text-white text-xl md:text-2xl whitespace-nowrap">Get Started</p>
    </button>
  );
}

function CallToActionContent() {
  return (
    <div className="flex flex-col items-center justify-center relative rounded-3xl shadow-lg w-full py-16 px-6" data-name="Call to Action Content">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-3xl" style={{ backgroundImage: "linear-gradient(102.318deg, rgb(250, 253, 255) 0%, rgb(225, 245, 255) 8.8353%, rgb(169, 228, 255) 39.928%, rgb(151, 210, 236) 56.061%, rgba(107, 209, 252, 0.79) 76.498%, rgba(186, 231, 249, 0.957) 92.204%, rgb(235, 249, 255) 99.916%)" }} />
      <div className="flex flex-col gap-10 items-center relative z-10 w-full">
        <CallToActionText />
        <Button />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_17.2px_0px_rgba(58,163,207,0.59)]" />
    </div>
  );
}

function CallToActionSection() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 md:px-8 py-12" data-name="Call to Action Section">
      <CallToActionContent />
    </div>
  );
}

function Company() {
  return (
    <div className="flex items-center" data-name="Company">
      <h3 className="font-semibold text-2xl text-black">Bridgely</h3>
    </div>
  );
}

function Text() {
  return (
    <div className="flex flex-col gap-4 items-start w-full" data-name="Text">
      <Company />
      <p className="text-gray-500 text-base leading-relaxed max-w-xs">
        The intelligent bridge connecting your ERPNext "Brain" with AI "Hands" for fully autonomous operations.
      </p>
    </div>
  );
}

function SocialLink() {
  return (
    <button className="block relative shrink-0 size-[24px]" data-name="Social link 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_553)" id="Social link 1">
          <path d={svgPaths.p3c382d72} fill="var(--fill-0, black)" fillOpacity="0.45" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_553">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

function SocialLink1() {
  return (
    <button className="block relative shrink-0 size-[24px]" data-name="Social link 2">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_559)" id="Social link 2">
          <g id="Vector">
            <path clipRule="evenodd" d={svgPaths.p1fcf5070} fill="black" fillOpacity="0.45" fillRule="evenodd" />
            <path d={svgPaths.pe7ea00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p1ab31680} fill="var(--fill-0, white)" />
            <path d={svgPaths.p28c6df0} fill="var(--fill-0, white)" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_559">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

function SocialLink2() {
  return (
    <button className="block relative shrink-0 size-[24px]" data-name="Social link 3">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Social link 3">
          <path d={svgPaths.pdaf0200} fill="var(--fill-0, black)" fillOpacity="0.45" id="Vector" />
        </g>
      </svg>
    </button>
  );
}

function SocialLinks() {
  return (
    <nav className="flex gap-4 items-center mt-2" data-name="Social links">
      <SocialLink />
      <SocialLink1 />
      <SocialLink2 />
    </nav>
  );
}

function Content() {
  return (
    <div className="flex flex-col gap-8 max-w-sm" data-name="Content">
      <Text />
      <SocialLinks />
    </div>
  );
}

function Header() {
  return (
    <div className="pb-4 border-b border-black/5 w-full mb-2" data-name="Header">
      <h4 className="font-semibold text-gray-900 text-lg">Features</h4>
    </div>
  );
}

function Column() {
  return (
    <nav className="flex flex-col gap-3 items-start min-w-[140px]" data-name="Column 1">
      <Header />
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Core features</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Pro experience</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Integrations</a>
    </nav>
  );
}

function Header1() {
  return (
    <div className="pb-4 border-b border-black/5 w-full mb-2" data-name="Header">
      <h4 className="font-semibold text-gray-900 text-lg">Learn more</h4>
    </div>
  );
}

function Column1() {
  return (
    <nav className="flex flex-col gap-3 items-start min-w-[140px]" data-name="Column 2">
      <Header1 />
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Blog</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Case studies</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Customer stories</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Best practices</a>
    </nav>
  );
}

function Header2() {
  return (
    <div className="pb-4 border-b border-black/5 w-full mb-2" data-name="Header">
      <h4 className="font-semibold text-gray-900 text-lg">Support</h4>
    </div>
  );
}

function Column2() {
  return (
    <nav className="flex flex-col gap-3 items-start min-w-[140px]" data-name="Column 3">
      <Header2 />
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Contact</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Support</a>
      <a href="#" className="text-gray-500 hover:text-[#1f468a] transition-colors">Legal</a>
    </nav>
  );
}

function Nav() {
  return (
    <div className="flex flex-wrap gap-12 md:gap-24" data-name="Nav">
      <Column />
      <Column1 />
      <Column2 />
    </div>
  );
}

function Container() {
  return (
    <div className="flex flex-col lg:flex-row justify-between w-full max-w-7xl mx-auto px-4 md:px-8 py-16 gap-12 border-t border-black/10" data-name="Container">
      <Content />
      <Nav />
    </div>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-white/30 backdrop-blur-sm" data-name="Footer 1">
      <Container />
    </footer>
  );
}

export default function Desktop() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen pb-24" style={{ backgroundImage: "linear-gradient(260.899deg, rgb(239, 240, 242) 6.6585%, rgb(240, 250, 255) 36.181%, rgb(250, 253, 255) 66.791%, rgb(240, 242, 246) 93.576%)" }} data-name="Desktop">
      <div className="w-full flex flex-col items-center gap-16 md:gap-24 pt-12 md:pt-20">
        <HeaderSection />
        <FeaturesSection />
        <DiagramSection />
        <ImpactSection />
        <CallToActionSection />
      </div>
    </div>
  );
}