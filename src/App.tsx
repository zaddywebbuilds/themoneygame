import { RegisterProvider, useRevealObserver, WhatsAppFloat } from './components/ui';
import { layout } from './rd/common';
import { Header, Hero, Letter } from './rd/Opening';
import { MoneyCheck, Story, Transformation } from './rd/Story';
import { Author, Consequences, Generations, Taught } from './rd/Education';
import { Audience, Curriculum, Different, Discovery, Showcase } from './rd/Product';
import { Library } from './rd/Library';
import { LeadEarn, Network, Package, Savings, Window } from './rd/Offer';
import { Faq, Final, Footer, Invitation, StickyBar } from './rd/Closing';

export default function App() {
  useRevealObserver();
  return (
    <RegisterProvider>
      <a className="rd-skip" href="#main">
        Skip to content
      </a>
      <Header />
      {layout.letterFirst && <Letter />}
      <Hero />
      <main id="main">
        {!layout.letterFirst && <Letter />}
        <Story />
        <Transformation />
        <MoneyCheck />
        <Author />
        <Taught />
        <Consequences />
        <Generations />
        <Discovery />
        <Showcase />
        <Curriculum />
        <Audience />
        <Different />
        <Library />
        <Savings />
        <Package />
        <Window />
        <Network />
        <LeadEarn />
        <Invitation />
        <Faq />
        <Final />
      </main>
      <Footer />
      <WhatsAppFloat />
      <StickyBar />
    </RegisterProvider>
  );
}
