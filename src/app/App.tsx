import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { HomePage } from "./pages/HomePage";
import { CBSEPage } from "./pages/CBSEPage";
import { ICSEPage } from "./pages/ICSEPage";
import { IGCSEPage } from "./pages/IGCSEPage";
import { BritishPage } from "./pages/BritishPage";
import { MOEUAEPage } from "./pages/MOEUAEPage";
import { OtherSyllabusPage } from "./pages/OtherSyllabusPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "./pages/TermsOfServicePage";
import { CookiePolicyPage } from "./pages/CookiePolicyPage";

function AppContent() {
  const { currentPage } = useNavigation();

  switch (currentPage) {
    case 'cbse':
      return <CBSEPage />;
    case 'icse':
      return <ICSEPage />;
    case 'igcse':
      return <IGCSEPage />;
    case 'british':
      return <BritishPage />;
    case 'moe-uae':
      return <MOEUAEPage />;
    case 'other':
      return <OtherSyllabusPage />;
    case 'privacy':
      return <PrivacyPolicyPage />;
    case 'terms':
      return <TermsOfServicePage />;
    case 'cookies':
      return <CookiePolicyPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}