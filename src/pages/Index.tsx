import { useState } from "react";
import Landing from "./Landing";
import ClientOnboarding from "@/components/ClientOnboarding";
import TherapistOnboarding from "@/components/TherapistOnboarding";
import TherapistVerificationStatus from "@/components/TherapistVerificationStatus";
import AdminPanel from "@/components/AdminPanel";

export default function Index() {
  const [currentView, setCurrentView] = useState<'landing' | 'consumer' | 'business' | 'onboarding' | 'business-onboarding' | 'business-verification' | 'admin'>('landing');
  const [userData, setUserData] = useState<any>(null);

  const handleAuthSuccess = (user: any) => {
    setUserData(user);
    if (user.userType === 'consumer' && !user.onboardingComplete) {
      setCurrentView('onboarding');
    } else if (user.userType === 'consumer') {
      // Redirect to consumer dashboard through the main app routing
      window.location.href = '/discover';
    } else if (user.userType === 'business' && user.needsVerification) {
      setCurrentView('business-onboarding');
    } else if (user.userType === 'business') {
      // Redirect to business dashboard through the main app routing
      window.location.href = '/discover';
    }
  };

  const handleProviderOnboardingComplete = (onboardingData: any) => {
    const completeUserData = {
      ...userData,
      onboardingData,
      applicationSubmitted: true,
      applicationId: onboardingData.applicationId
    };
    setUserData(completeUserData);
    setCurrentView('business-verification');
  };

  const handleOnboardingComplete = (onboardingData: any) => {
    // In a real app, this would save to database
    const completeUserData = {
      ...userData,
      onboardingData,
      onboardingComplete: true
    };
    setUserData(completeUserData);
    // Redirect to user dashboard
    window.location.href = '/dashboard';
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setUserData(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <Landing onAuthSuccess={handleAuthSuccess} />;
      case 'onboarding':
        return (
          <ClientOnboarding 
            onComplete={handleOnboardingComplete}
            onBack={handleBackToLanding}
          />
        );
      case 'business-onboarding':
        return (
          <TherapistOnboarding
            onComplete={handleProviderOnboardingComplete}
            onBack={handleBackToLanding}
          />
        );
      case 'business-verification':
        return (
          <TherapistVerificationStatus
            applicationId={userData?.applicationId || 'PR123456'}
            onBack={handleBackToLanding}
          />
        );
      case 'admin':
        return <AdminPanel onClose={() => setCurrentView('landing')} />;
      default:
        return <Landing onAuthSuccess={handleAuthSuccess} />;
    }
  };

  return renderCurrentView();
}
