import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TermsOfService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Terms of Service</h1>
              <p className="text-muted-foreground">Last updated: December 2024</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Terms of Service for Find My Outlet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using Find My Outlet ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
              <p className="text-muted-foreground">
                Find My Outlet is a wellness platform that connects users with activity providers, wellness services, and community support. 
                Our platform facilitates discovery, booking, and community building around mental wellness and stress relief activities.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Account Creation</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>You must provide accurate and complete information when creating an account</li>
                  <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                  <li>You must be at least 13 years old to create an account</li>
                  <li>One person may not maintain multiple accounts</li>
                </ul>
                
                <h3 className="text-lg font-medium">Account Responsibilities</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>You are responsible for all activities that occur under your account</li>
                  <li>You must notify us immediately of any unauthorized use of your account</li>
                  <li>We reserve the right to suspend or terminate accounts that violate these terms</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">4. User Conduct</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Prohibited Activities</h3>
                <p className="text-muted-foreground">You agree not to:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Use the platform for any unlawful purpose or in violation of any laws</li>
                  <li>Harass, abuse, or harm other users or providers</li>
                  <li>Post false, misleading, or fraudulent information</li>
                  <li>Attempt to gain unauthorized access to the platform or other accounts</li>
                  <li>Interfere with the proper functioning of the platform</li>
                  <li>Use automated systems to access the platform without permission</li>
                  <li>Share inappropriate, offensive, or harmful content</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">5. Activity Providers</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Provider Requirements</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Providers must be verified and meet our quality standards</li>
                  <li>Providers are responsible for their own services, pricing, and availability</li>
                  <li>Providers must maintain appropriate insurance and certifications</li>
                  <li>Providers must comply with all applicable laws and regulations</li>
                </ul>
                
                <h3 className="text-lg font-medium">Provider Responsibilities</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Provide accurate information about services and pricing</li>
                  <li>Honor bookings and appointments made through the platform</li>
                  <li>Maintain professional standards and conduct</li>
                  <li>Respond promptly to user inquiries and feedback</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">6. Bookings and Payments</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Booking Process</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Bookings are subject to provider availability and approval</li>
                  <li>Users are responsible for showing up to scheduled appointments</li>
                  <li>Cancellation policies vary by provider and are clearly stated</li>
                  <li>We facilitate bookings but are not responsible for the actual services provided</li>
                </ul>
                
                <h3 className="text-lg font-medium">Payment Terms</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Payments are processed securely through third-party payment processors</li>
                  <li>All fees and charges are clearly displayed before booking</li>
                  <li>Refunds are subject to provider policies and platform terms</li>
                  <li>We may charge service fees for platform usage</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">7. Privacy and Data Protection</h2>
              <p className="text-muted-foreground">
                Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information. 
                By using our platform, you consent to the collection and use of information as described in our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">8. Intellectual Property</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Platform Content</h3>
                <p className="text-muted-foreground">
                  The platform and its original content, features, and functionality are owned by Find My Outlet and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
                
                <h3 className="text-lg font-medium">User Content</h3>
                <p className="text-muted-foreground">
                  You retain ownership of content you post on the platform, but grant us a license to use, display, and distribute such content in connection with the platform.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">9. Disclaimers and Limitations</h2>
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Service Disclaimer</h3>
                <p className="text-muted-foreground">
                  The platform is provided "as is" without warranties of any kind. We do not guarantee the accuracy, completeness, or reliability of any information on the platform.
                </p>
                
                <h3 className="text-lg font-medium">Limitation of Liability</h3>
                <p className="text-muted-foreground">
                  To the maximum extent permitted by law, Find My Outlet shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">10. Termination</h2>
              <p className="text-muted-foreground">
                We may terminate or suspend your account and access to the platform immediately, without prior notice, for any reason, including breach of these Terms of Service. 
                You may also terminate your account at any time by contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">11. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. We will notify users of any significant changes. 
                Your continued use of the platform after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms of Service shall be governed by and construed in accordance with the laws of the jurisdiction in which Find My Outlet operates, 
                without regard to conflict of law principles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">13. Contact Information</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-3 p-4 bg-muted rounded-lg">
                <p><strong>Email:</strong> legal@findmyoutlet.com</p>
                <p><strong>Address:</strong> Find My Outlet, Legal Department</p>
                <p>123 Wellness Street, Health City, HC 12345</p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



