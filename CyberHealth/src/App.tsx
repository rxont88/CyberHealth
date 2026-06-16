import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { CmsRoute } from './components/CmsRoute';
import { Home } from './pages/Home';
import { Phishing } from './pages/Phishing';
import { Deepfakes } from './pages/Deepfakes';
import { Stealers } from './pages/Stealers';
import { QRPhishing } from './pages/QRPhishing';
import { Passwords } from './pages/Passwords';
import { DataExposure } from './pages/DataExposure';
import { DeviceSecurity } from './pages/DeviceSecurity';
import { MaliciousLinks } from './pages/MaliciousLinks';
import { SessionTheft } from './pages/SessionTheft';
import { ScreenSharing } from './pages/ScreenSharing';
import { FakeExtensions } from './pages/FakeExtensions';
import { MoneyTheft } from './pages/MoneyTheft';
import { Droppers } from './pages/Droppers';
import { QuickGuide } from './pages/QuickGuide';
import { TelegramChecklist } from './pages/TelegramChecklist';
import { VKChecklist } from './pages/VKChecklist';
import { OKChecklist } from './pages/OKChecklist';
import { MailChecklist } from './pages/MailChecklist';
import { GosuslugiChecklist } from './pages/GosuslugiChecklist';
import { WhatsAppChecklist } from './pages/WhatsAppChecklist';
import { TelegramHacked } from './pages/TelegramHacked';
import { VKHacked } from './pages/VKHacked';
import { OKHacked } from './pages/OKHacked';
import { MailHacked } from './pages/MailHacked';
import { GosuslugiHacked } from './pages/GosuslugiHacked';
import { WhatsAppHacked } from './pages/WhatsAppHacked';
import { HackedAccount } from './pages/HackedAccount';
import { Resources } from './pages/Resources';
import { Glossary } from './pages/Glossary';
import { SecurityNews } from './pages/SecurityNews';

export function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<CmsRoute pageSlug="home"><Home /></CmsRoute>} />
          <Route path="/phishing" element={<CmsRoute pageSlug="phishing"><Phishing /></CmsRoute>} />
          <Route path="/deepfakes" element={<CmsRoute pageSlug="deepfakes"><Deepfakes /></CmsRoute>} />
          <Route path="/stealers" element={<CmsRoute pageSlug="stealers"><Stealers /></CmsRoute>} />
          <Route path="/qr-phishing" element={<CmsRoute pageSlug="qr-phishing"><QRPhishing /></CmsRoute>} />
          <Route path="/passwords" element={<CmsRoute pageSlug="passwords"><Passwords /></CmsRoute>} />
          <Route path="/data-exposure" element={<CmsRoute pageSlug="data-exposure"><DataExposure /></CmsRoute>} />
          <Route path="/device-security" element={<CmsRoute pageSlug="device-security"><DeviceSecurity /></CmsRoute>} />
          <Route path="/malicious-links" element={<CmsRoute pageSlug="malicious-links"><MaliciousLinks /></CmsRoute>} />
          <Route path="/session-theft" element={<CmsRoute pageSlug="session-theft"><SessionTheft /></CmsRoute>} />
          <Route path="/screen-sharing" element={<CmsRoute pageSlug="screen-sharing"><ScreenSharing /></CmsRoute>} />
          <Route path="/fake-extensions" element={<CmsRoute pageSlug="fake-extensions"><FakeExtensions /></CmsRoute>} />
          <Route path="/money-theft" element={<CmsRoute pageSlug="money-theft"><MoneyTheft /></CmsRoute>} />
          <Route path="/droppers" element={<CmsRoute pageSlug="droppers"><Droppers /></CmsRoute>} />
          <Route path="/quick-guide" element={<CmsRoute pageSlug="quick-guide"><QuickGuide /></CmsRoute>} />
          <Route path="/telegram-checklist" element={<CmsRoute pageSlug="telegram-checklist"><TelegramChecklist /></CmsRoute>} />
          <Route path="/vk-checklist" element={<CmsRoute pageSlug="vk-checklist"><VKChecklist /></CmsRoute>} />
          <Route path="/ok-checklist" element={<CmsRoute pageSlug="ok-checklist"><OKChecklist /></CmsRoute>} />
          <Route path="/mail-checklist" element={<CmsRoute pageSlug="mail-checklist"><MailChecklist /></CmsRoute>} />
          <Route path="/gosuslugi-checklist" element={<CmsRoute pageSlug="gosuslugi-checklist"><GosuslugiChecklist /></CmsRoute>} />
          <Route path="/whatsapp-checklist" element={<CmsRoute pageSlug="whatsapp-checklist"><WhatsAppChecklist /></CmsRoute>} />
          <Route path="/telegram-hacked" element={<CmsRoute pageSlug="telegram-hacked"><TelegramHacked /></CmsRoute>} />
          <Route path="/vk-hacked" element={<CmsRoute pageSlug="vk-hacked"><VKHacked /></CmsRoute>} />
          <Route path="/ok-hacked" element={<CmsRoute pageSlug="ok-hacked"><OKHacked /></CmsRoute>} />
          <Route path="/mail-hacked" element={<CmsRoute pageSlug="mail-hacked"><MailHacked /></CmsRoute>} />
          <Route path="/gosuslugi-hacked" element={<CmsRoute pageSlug="gosuslugi-hacked"><GosuslugiHacked /></CmsRoute>} />
          <Route path="/whatsapp-hacked" element={<CmsRoute pageSlug="whatsapp-hacked"><WhatsAppHacked /></CmsRoute>} />
          <Route path="/hacked-account" element={<CmsRoute pageSlug="hacked-account"><HackedAccount /></CmsRoute>} />
          <Route path="/resources" element={<CmsRoute pageSlug="resources"><Resources /></CmsRoute>} />
          <Route path="/glossary" element={<CmsRoute pageSlug="glossary"><Glossary /></CmsRoute>} />
          <Route path="/security-news" element={<CmsRoute pageSlug="security-news"><SecurityNews /></CmsRoute>} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
