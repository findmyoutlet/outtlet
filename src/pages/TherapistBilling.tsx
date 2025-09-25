import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, DollarSign, TrendingUp, CreditCard, Download, Filter } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistBillingProps {
  user: any;
}

export function TherapistBilling({ user }: TherapistBillingProps) {
  const [payments, setPayments] = useState<any[]>([]);
  const [filteredPayments, setFilteredPayments] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    thisMonth: 0,
    pendingPayments: 0,
    completedSessions: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        const { data: therapistProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!therapistProfile) return;

        // Fetch payments
        const { data: paymentsData } = await supabase
          .from('payments')
          .select(`
            *,
            appointment:appointment_id (
              scheduled_at,
              duration_minutes,
              session_type
            )
          `)
          .eq('therapist_id', therapistProfile.id)
          .order('created_at', { ascending: false });

        // Get client info for each payment
        if (paymentsData && paymentsData.length > 0) {
          const clientIds = [...new Set(paymentsData.map(payment => payment.client_id))];
          
          const { data: clientData } = await supabase
            .from('profiles')
            .select('id, first_name, last_name')
            .in('id', clientIds);

          const paymentsWithClients = paymentsData.map(payment => ({
            ...payment,
            client: clientData?.find(client => client.id === payment.client_id)
          }));

          setPayments(paymentsWithClients);
          setFilteredPayments(paymentsWithClients);

          // Calculate stats
          const totalEarnings = paymentsWithClients
            .filter(p => p.status === 'completed')
            .reduce((sum, payment) => sum + Number(payment.amount), 0);
          
          const currentMonth = new Date().getMonth();
          const currentYear = new Date().getFullYear();
          
          const thisMonth = paymentsWithClients
            .filter(p => {
              const paymentDate = new Date(p.payment_date || p.created_at);
              return p.status === 'completed' && 
                     paymentDate.getMonth() === currentMonth && 
                     paymentDate.getFullYear() === currentYear;
            })
            .reduce((sum, payment) => sum + Number(payment.amount), 0);

          const pendingPayments = paymentsWithClients
            .filter(p => p.status === 'pending')
            .reduce((sum, payment) => sum + Number(payment.amount), 0);

          const completedSessions = paymentsWithClients
            .filter(p => p.status === 'completed').length;

          setStats({
            totalEarnings,
            thisMonth,
            pendingPayments,
            completedSessions
          });
        }

      } catch (error) {
        console.error('Error fetching billing data:', error);
        toast({
          title: "Error",
          description: "Failed to load billing data",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchBillingData();
  }, [user.id, toast]);

  useEffect(() => {
    let filtered = payments;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(payment => payment.status === filterStatus);
    }

    // Filter by date range
    if (dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateRange) {
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case 'quarter':
          filterDate.setMonth(now.getMonth() - 3);
          break;
      }
      
      filtered = filtered.filter(payment => 
        new Date(payment.created_at) >= filterDate
      );
    }

    setFilteredPayments(filtered);
  }, [payments, filterStatus, dateRange]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'failed':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Billing & Payments</h1>
        <p className="text-muted-foreground">Track your earnings and manage payment information</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.totalEarnings)}</div>
            <p className="text-xs text-muted-foreground">All time revenue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.thisMonth)}</div>
            <p className="text-xs text-muted-foreground">Current month earnings</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.pendingPayments)}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessions</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedSessions}</div>
            <p className="text-xs text-muted-foreground">Completed sessions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transactions">Payment History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Payment Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Payment Transactions</h2>
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="week">Last Week</SelectItem>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="quarter">Last Quarter</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="space-y-0">
                {filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border-b last:border-b-0 hover:bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <DollarSign className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {payment.client?.first_name} {payment.client?.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(payment.created_at)} • {payment.payment_method || 'Credit Card'}
                          </p>
                          {payment.appointment && (
                            <p className="text-xs text-muted-foreground">
                              Session: {formatDate(payment.appointment.scheduled_at)} • {payment.appointment.duration_minutes} min
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">{formatCurrency(payment.amount)}</p>
                        <Badge variant={getStatusColor(payment.status)} className="text-xs">
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No transactions found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Track your practice's financial performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
                <p className="text-muted-foreground mb-6">
                  Detailed revenue analytics and reporting features coming soon.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Monthly Revenue</h4>
                      <p className="text-2xl font-bold">{formatCurrency(stats.thisMonth)}</p>
                      <p className="text-sm text-muted-foreground">Current month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Average Session Value</h4>
                      <p className="text-2xl font-bold">
                        {stats.completedSessions > 0 
                          ? formatCurrency(stats.totalEarnings / stats.completedSessions)
                          : formatCurrency(0)
                        }
                      </p>
                      <p className="text-sm text-muted-foreground">Per session</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Settings</CardTitle>
              <CardDescription>Configure your payment preferences and banking details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="hourly-rate">Hourly Rate</Label>
                  <Input id="hourly-rate" placeholder="$150.00" />
                </div>
                
                <div>
                  <Label htmlFor="payment-methods">Accepted Payment Methods</Label>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Credit Card</Badge>
                    <Badge variant="secondary">Insurance</Badge>
                    <Badge variant="outline">+ Add Method</Badge>
                  </div>
                </div>

                <div>
                  <Label>Bank Account</Label>
                  <div className="mt-2 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Chase Bank ****1234</p>
                        <p className="text-sm text-muted-foreground">Primary deposit account</p>
                      </div>
                      <Button variant="outline" size="sm">Update</Button>
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Automatic Payments</Label>
                  <div className="mt-2 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Weekly payouts</p>
                        <p className="text-sm text-muted-foreground">Automatic transfer every Friday</p>
                      </div>
                      <Badge variant="default">Enabled</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button>Save Settings</Button>
                  <Button variant="outline">Reset</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}