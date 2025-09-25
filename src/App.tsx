import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User, Session } from "@supabase/supabase-js";

// Components
import SplashScreen from "./components/SplashScreen";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ActivityDiscovery from "./pages/ActivityDiscovery";
import UserProfile from "./pages/UserProfile";
import CheckIn from "./pages/CheckIn";
import Community from "./pages/Community";
import BusinessOnboarding from "./pages/BusinessOnboarding";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import { DashboardLayout } from "./components/DashboardLayout";
import { ClientDashboardMain } from "./pages/ClientDashboardMain";
import { TherapistDashboardMain } from "./pages/TherapistDashboardMain";
import { ClientAppointments } from "./pages/ClientAppointments";
import { TherapistAppointments } from "./pages/TherapistAppointments";
import { ClientGoals } from "./pages/ClientGoals";
import { Messages } from "./components/Messages";
import { ClientTherapist } from "./pages/ClientTherapist";
import { ClientBilling } from "./pages/ClientBilling";
import { ClientAssistant } from "./pages/ClientAssistant";
import { ClientProfile } from "./pages/ClientProfile";
import { TherapistClients } from "./pages/TherapistClients";
import { TherapistNotes } from "./pages/TherapistNotes";
import { TherapistBilling } from "./pages/TherapistBilling";
import { TherapistSettings } from "./pages/TherapistSettings";
import { TherapistProfile } from "./pages/TherapistProfile";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children, user }: { children: React.ReactNode; user: User | null }) {
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSuccess = (user: User) => {
    setUser(user);
  };

  const handleSignOut = () => {
    setUser(null);
    setSession(null);
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/" 
              element={user ? <Navigate to="/discover" replace /> : <Index />} 
            />

            {/* Activity Discovery - New Main Page */}
            <Route 
              path="/discover" 
              element={
                <ProtectedRoute user={user}>
                  <ActivityDiscovery user={user} />
                </ProtectedRoute>
              } 
            />

            {/* User Profile */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute user={user}>
                  <UserProfile user={user} userType="consumer" />
                </ProtectedRoute>
              } 
            />

            {/* Check-in Page */}
            <Route 
              path="/checkin" 
              element={
                <ProtectedRoute user={user}>
                  <CheckIn user={user} />
                </ProtectedRoute>
              } 
            />

            {/* Community Page */}
            <Route 
              path="/community" 
              element={
                <ProtectedRoute user={user}>
                  <Community user={user} />
                </ProtectedRoute>
              } 
            />

            {/* Business Onboarding */}
            <Route 
              path="/business-onboarding" 
              element={
                <ProtectedRoute user={user}>
                  <BusinessOnboarding user={user} />
                </ProtectedRoute>
              } 
            />

            {/* Legal Pages */}
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />

            {/* Protected Dashboard Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute user={user}>
                  <DashboardLayout user={user} onSignOut={handleSignOut}>
                    {user?.user_metadata?.user_type === 'therapist' ? (
                      <TherapistDashboardMain user={user} />
                    ) : (
                      <ClientDashboardMain user={user} />
                    )}
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* Client Routes */}
            <Route 
              path="/client/*" 
              element={
                <ProtectedRoute user={user}>
                  <DashboardLayout user={user} onSignOut={handleSignOut}>
                    <Routes>
                      <Route path="dashboard" element={<ClientDashboardMain user={user} />} />
                      <Route path="appointments" element={<ClientAppointments user={user} />} />
                      <Route path="therapist" element={<ClientTherapist user={user} />} />
                      <Route path="goals" element={<ClientGoals user={user} />} />
                      <Route path="billing" element={<ClientBilling user={user} />} />
                      <Route path="messages" element={<Messages user={user} userType="client" />} />
                      <Route path="assistant" element={<ClientAssistant user={user} />} />
                      <Route path="profile" element={<ClientProfile user={user} />} />
                    </Routes>
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* Therapist Routes */}
            <Route 
              path="/therapist/*" 
              element={
                <ProtectedRoute user={user}>
                  <DashboardLayout user={user} onSignOut={handleSignOut}>
                    <Routes>
                      <Route path="dashboard" element={<TherapistDashboardMain user={user} />} />
                      <Route path="appointments" element={<TherapistAppointments user={user} />} />
                      <Route path="clients" element={<TherapistClients user={user} />} />
                      <Route path="notes" element={<TherapistNotes user={user} />} />
                      <Route path="billing" element={<TherapistBilling user={user} />} />
                      <Route path="messages" element={<Messages user={user} userType="therapist" />} />
                      <Route path="settings" element={<TherapistSettings user={user} />} />
                      <Route path="profile" element={<TherapistProfile user={user} />} />
                    </Routes>
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
