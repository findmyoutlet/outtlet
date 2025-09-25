import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Shield, Download, Plus, Edit } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ClientBillingProps {
  user: any;
}

export function ClientBilling({ user }: ClientBillingProps) {
  const [payments, setPayments] = useState<any[]>([]);
  const [insurance, setInsurance] = useState<any>(null);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        const { data: clientProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!clientProfile) return;

        // Fetch payments
        const { data: paymentsData } = await supabase
          .from('payments')
          .select('*')
          .eq('client_id', clientProfile.id)
          .order('created_at', { ascending: false });

        // Fetch insurance info
        const { data: insuranceData } = await supabase
          .from('insurance_info')
          .select('*')
          .eq('client_id', clientProfile.id)
          .maybeSingle();

        // Fetch subscriptions
        const { data: subscriptionsData } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('client_id', clientProfile.id);

        setPayments(paymentsData || []);
        setInsurance(insuranceData);
        setSubscriptions(subscriptionsData || []);

      } catch (error) {
        console.error('Error fetching billing data:', error);
        toast({
          title: "Error",
          description: "Failed to load billing information",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchBillingData();
  }, [user.id, toast]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Billing & Insurance</h1>

      <Tabs defaultValue="billing" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="billing">Payment History</TabsTrigger>
          <TabsTrigger value="insurance">Insurance</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
        </TabsList>

        <TabsContent value="billing" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Payment History</h2>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="space-y-0">
                {payments.length > 0 ? (
                  payments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border-b last:border-b-0">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <CreditCard className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Session Payment</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(payment.created_at)} • {payment.payment_method}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(payment.amount)}</p>
                        <Badge 
                          variant={payment.status === 'completed' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No payment history found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insurance" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Insurance Information</h2>
            <Button>
              {insurance ? <Edit className="h-4 w-4 mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
              {insurance ? 'Update' : 'Add'} Insurance
            </Button>
          </div>

          {insurance ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      {insurance.provider_name}
                    </CardTitle>
                    <CardDescription>Policy #{insurance.policy_number}</CardDescription>
                  </div>
                  <Badge variant={insurance.is_verified ? 'default' : 'secondary'}>
                    {insurance.is_verified ? 'Verified' : 'Pending Verification'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Group Number</Label>
                    <p className="text-sm text-muted-foreground">{insurance.group_number || 'N/A'}</p>
                  </div>
                  <div>
                    <Label>Expiry Date</Label>
                    <p className="text-sm text-muted-foreground">
                      {insurance.expiry_date ? formatDate(insurance.expiry_date) : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <Label>Copay Amount</Label>
                    <p className="text-sm text-muted-foreground">
                      {insurance.copay_amount ? formatCurrency(insurance.copay_amount) : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <Label>Coverage Percentage</Label>
                    <p className="text-sm text-muted-foreground">
                      {insurance.coverage_percentage ? `${insurance.coverage_percentage}%` : 'N/A'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Insurance Information</h3>
                <p className="text-muted-foreground mb-6">
                  Add your insurance information to check coverage and benefits.
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Insurance Details
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Active Subscriptions</h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Plan
            </Button>
          </div>

          {subscriptions.length > 0 ? (
            <div className="grid gap-4">
              {subscriptions.map((subscription) => (
                <Card key={subscription.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{subscription.plan_type}</CardTitle>
                        <CardDescription>
                          {formatCurrency(subscription.price)} per month
                        </CardDescription>
                      </div>
                      <Badge variant={subscription.status === 'active' ? 'default' : 'secondary'}>
                        {subscription.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Current Period:</span>
                        <span>
                          {subscription.current_period_start && formatDate(subscription.current_period_start)} - {subscription.current_period_end && formatDate(subscription.current_period_end)}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm">Manage</Button>
                        <Button variant="outline" size="sm">Cancel</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <CreditCard className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Subscriptions</h3>
                <p className="text-muted-foreground mb-6">
                  Subscribe to a therapy plan for regular sessions at discounted rates.
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Browse Plans
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}