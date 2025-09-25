import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "./ClientSidebar";
import { TherapistSidebar } from "./TherapistSidebar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  user: any;
  onSignOut: () => void;
}

export function DashboardLayout({ children, user, onSignOut }: DashboardLayoutProps) {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user?.id) return;

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error('Error fetching user profile:', error);
          toast({
            title: "Profile Error",
            description: "Unable to load user profile",
            variant: "destructive",
          });
          return;
        }

        setUserProfile(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProfile();
  }, [user?.id, toast]);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      onSignOut();
    } catch (error) {
      console.error('Error signing out:', error);
      toast({
        title: "Sign Out Error",
        description: "Unable to sign out",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Determine user type from profile or metadata
  const userType = userProfile?.user_type || user?.user_metadata?.user_type || 'client';

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {/* Global Sidebar Trigger */}
        <header className="fixed top-0 left-0 z-50 h-12 flex items-center border-b bg-background">
          <SidebarTrigger className="ml-2" />
        </header>

        {/* Sidebar based on user type */}
        {userType === 'therapist' ? (
          <TherapistSidebar user={user} onSignOut={handleSignOut} />
        ) : (
          <ClientSidebar user={user} onSignOut={handleSignOut} />
        )}

        {/* Main Content */}
        <main className="flex-1 pt-12">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}