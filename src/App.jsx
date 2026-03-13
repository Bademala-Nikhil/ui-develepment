import { useState } from 'react'
import Header from './components/Header';
import IphoneHeroSection from './components/IphoneHeroSection';
import IphonModelsSection from './components/IphoneModelsSection';
import WaysToSaveSection from './components/WaysToSaveSection';
import ShoppingGuidesSection from './components/ShoppingGuidesSection';
import SetupSupportSection from './components/SetupSupportSection';
import AccessoriesSection from './components/AccessoriesSection';
import IphoneExperienceSection from './components/IphoneExperienceSection';
import SpecialStoresSection from './components/SpecialStoresSection';
import LegalNotesSection from './components/LegalNotesSection';
import FooterSection from './components/FooterSection';

function App() {

  return (
    <>
      <Header />
      <IphoneHeroSection />
      <IphonModelsSection />
      <WaysToSaveSection />
      <ShoppingGuidesSection />
      <SetupSupportSection />
      <AccessoriesSection />
      <IphoneExperienceSection />
      <SpecialStoresSection />
      <LegalNotesSection />
      <FooterSection />
    </>
  )
}

export default App
