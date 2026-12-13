import { RegisterProvider, useDepth, useRevealObserver, WhatsAppFloat } from './components/ui';
import { Contributions, MoneyCheck, Outcomes, SectionNav } from './sections/Conversion';
import { Comparison, Consequences, Discovery, Gap, Hero, OfferStrip, SevenConsequences } from './sections/Opening';
import { Audience, Curriculum, Different, ReadWatch, Reveal } from './sections/Product';
import { AgricultureBooks, BonusLibrary, WealthBooks } from './sections/Bonuses';
import { Calculator, Founding, LearnLeadEarn, Network } from './sections/Founding';
import { Author, CompletePackage, Faq, FinalCTA, Footer, Invitation, RegisterNow, StickyBar } from './sections/Closing';

export default function App() {
  useRevealObserver();
  useDepth();
  return (
    <RegisterProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Hero />
      <SectionNav />
      <main id="main">
        <OfferStrip />
        <Gap />
        <Outcomes />
        <MoneyCheck />
        <Author />
        <Comparison />
        <Consequences />
        <SevenConsequences />
        <Discovery />
        <Reveal />
        <ReadWatch />
        <Curriculum />
        <Audience />
        <Different />
        <BonusLibrary />
        <AgricultureBooks />
        <WealthBooks />
        <Contributions />
        <CompletePackage />
        <RegisterNow />
        <Founding />
        <Network />
        <LearnLeadEarn />
        <Calculator />
        <Invitation />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <StickyBar />
    </RegisterProvider>
  );
}
