import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  CreditCard, 
  Plus, 
  Download, 
  Calendar, 
  DollarSign,
  Receipt,
  AlertCircle,
  CheckCircle2,
  Clock,
  Trash2,
  Edit,
  Wallet,
  TrendingUp,
  FileText,
  Send
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface PaymentMethod {
  id: number;
  type: 'credit' | 'debit' | 'bank';
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
  nickname?: string;
}

interface Transaction {
  id: number;
  type: 'payment' | 'refund' | 'subscription' | 'copay';
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  date: string;
  description: string;
  paymentMethod: string;
  therapist?: string;
  sessionId?: number;
  invoiceUrl?: string;
}

interface Subscription {
  id: number;
  plan: string;
  amount: number;
  interval: 'monthly' | 'quarterly' | 'annually';
  status: 'active' | 'cancelled' | 'past_due';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  nextBillingDate: string;
  features: string[];
}

interface PaymentManagementProps {
  userType: 'client' | 'therapist';
  user: any;
}

export default function PaymentManagement({ userType, user }: PaymentManagementProps) {
  const [selectedMethod, setSelectedMethod] = useState<number | null>(null);
  const [isAddingMethod, setIsAddingMethod] = useState(false);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [payments, setPayments] = useState<Transaction[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
        // Get user's profile ID first (this should be passed as prop in a real app)
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user?.id)
          .single();

        if (!profile) return;

        // Fetch payments
        const { data: paymentsData, error: paymentsError } = await supabase
          .from('payments')
          .select('*')
          .eq(userType === 'client' ? 'client_id' : 'therapist_id', profile.id)
          .order('created_at', { ascending: false });

        if (paymentsError) throw paymentsError;

        // Format payments data
        const formattedPayments: Transaction[] = paymentsData?.map(payment => ({
          id: Number(payment.id) || 0,
          type: 'payment' as const,
          amount: Number(payment.amount),
          currency: payment.currency,
          status: payment.status as 'completed' | 'pending' | 'failed' | 'refunded',
          date: payment.payment_date || payment.created_at,
          description: `Payment - ${payment.payment_method}`,
          paymentMethod: payment.payment_method,
          therapist: undefined,
          sessionId: payment.appointment_id ? Number(payment.appointment_id) : undefined,
          invoiceUrl: undefined
        })) || [];

        setPayments(formattedPayments);

        // Fetch subscription if user is a client
        if (userType === 'client') {
          const { data: subscriptionData, error: subscriptionError } = await supabase
            .from('subscriptions')
            .select('*')
            .eq('client_id', profile.id)
            .eq('status', 'active')
            .single();

          if (subscriptionData && !subscriptionError) {
            const formattedSubscription: Subscription = {
              id: Number(subscriptionData.id) || 0,
              plan: subscriptionData.plan_type,
              amount: Number(subscriptionData.price),
              interval: 'monthly',
              status: subscriptionData.status as 'active' | 'cancelled' | 'past_due',
              currentPeriodStart: subscriptionData.current_period_start || '',
              currentPeriodEnd: subscriptionData.current_period_end || '',
              nextBillingDate: subscriptionData.current_period_end || '',
              features: [
                'Unlimited messaging with therapists',
                'Priority booking',
                'AI therapy assistant',
                'Progress tracking & analytics',
                'Family therapy sessions'
              ]
            };
            setSubscription(formattedSubscription);
          }
        }
      } catch (error) {
        console.error('Error fetching payment data:', error);
        toast({
          title: "Error",
          description: "Failed to load payment information. Please try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentData();
  }, [userType, user?.id, toast]);

  // Mock payment methods (these would typically be stored encrypted)
  const paymentMethods: PaymentMethod[] = [
    {
      id: 1,
      type: 'credit',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true,
      nickname: 'Primary Card'
    }
  ];

  const [newPaymentMethod, setNewPaymentMethod] = useState({
    type: 'credit',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    name: '',
    nickname: ''
  });

  const handleAddPaymentMethod = () => {
    if (!newPaymentMethod.cardNumber || !newPaymentMethod.expiryMonth || !newPaymentMethod.expiryYear || !newPaymentMethod.cvv) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required payment details.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Payment Method Added",
      description: "Your new payment method has been securely saved.",
    });

    setIsAddingMethod(false);
    setNewPaymentMethod({
      type: 'credit',
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      name: '',
      nickname: ''
    });
  };

  const handleSetDefaultPaymentMethod = (methodId: number) => {
    toast({
      title: "Default Payment Method Updated",
      description: "This payment method is now your default for future transactions.",
    });
  };

  const handleDeletePaymentMethod = (methodId: number) => {
    toast({
      title: "Payment Method Removed",
      description: "The payment method has been removed from your account.",
    });
  };

  const handleDownloadInvoice = (transactionId: number) => {
    toast({
      title: "Invoice Downloaded",
      description: "Your invoice has been downloaded successfully.",
    });
  };

  const handleUpgradeSubscription = () => {
    toast({
      title: "Subscription Upgrade",
      description: "Redirecting to upgrade your subscription plan...",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'failed': return 'text-red-600 bg-red-50 border-red-200';
      case 'refunded': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'failed': return <AlertCircle className="h-4 w-4" />;
      case 'refunded': return <TrendingUp className="h-4 w-4 rotate-180" />;
      default: return <Receipt className="h-4 w-4" />;
    }
  };

  const getCardIcon = (brand: string) => {
    return <CreditCard className="h-6 w-6" />;
  };

  const totalSpent = payments
    .filter(t => t.amount > 0 && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlySpend = payments
    .filter(t => t.amount > 0 && t.status === 'completed' && t.date.startsWith('2024-12'))
    .reduce((sum, t) => sum + t.amount, 0);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading payment information...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Payment Management</h2>
          <p className="text-muted-foreground">
            Manage your payments, subscriptions, and billing information
          </p>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${monthlySpend.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground">
                  Spent on therapy services
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <Wallet className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground">
                  All-time payments
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Jan 1</div>
                <p className="text-xs text-muted-foreground">
                  Premium subscription renewal
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest payment activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payments.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full border ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()} • {transaction.paymentMethod}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${transaction.amount < 0 ? 'text-green-600' : 'text-foreground'}`}>
                        {transaction.amount < 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </p>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methods" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Payment Methods</h3>
            <Dialog open={isAddingMethod} onOpenChange={setIsAddingMethod}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Payment Method
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Payment Method</DialogTitle>
                  <DialogDescription>
                    Add a new credit card or bank account for payments
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input
                      id="card-number"
                      placeholder="1234 5678 9012 3456"
                      value={newPaymentMethod.cardNumber}
                      onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, cardNumber: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry-month">Month</Label>
                      <Select 
                        value={newPaymentMethod.expiryMonth}
                        onValueChange={(value) => setNewPaymentMethod(prev => ({ ...prev, expiryMonth: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="MM" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => (
                            <SelectItem key={i + 1} value={(i + 1).toString().padStart(2, '0')}>
                              {(i + 1).toString().padStart(2, '0')}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="expiry-year">Year</Label>
                      <Select 
                        value={newPaymentMethod.expiryYear}
                        onValueChange={(value) => setNewPaymentMethod(prev => ({ ...prev, expiryYear: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="YYYY" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => (
                            <SelectItem key={2024 + i} value={(2024 + i).toString()}>
                              {2024 + i}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={newPaymentMethod.cvv}
                      onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, cvv: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardholder-name">Cardholder Name</Label>
                    <Input
                      id="cardholder-name"
                      placeholder="John Doe"
                      value={newPaymentMethod.name}
                      onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nickname">Nickname (Optional)</Label>
                    <Input
                      id="nickname"
                      placeholder="My Visa Card"
                      value={newPaymentMethod.nickname}
                      onChange={(e) => setNewPaymentMethod(prev => ({ ...prev, nickname: e.target.value }))}
                    />
                  </div>

                  <Button 
                    onClick={() => window.location.href = '/client/billing'}
                    className="w-full"
                  >
                    Add Payment Method
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {paymentMethods.map((method) => (
              <Card key={method.id} className={`${method.isDefault ? 'border-primary' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getCardIcon(method.brand)}
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-medium">
                            {method.brand} •••• {method.last4}
                          </p>
                          {method.isDefault && (
                            <Badge variant="default" className="text-xs">Default</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {method.nickname && `${method.nickname} • `}
                          {method.type === 'bank' ? 'Bank Account' : `Expires ${method.expiryMonth}/${method.expiryYear}`}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {!method.isDefault && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleSetDefaultPaymentMethod(method.id)}
                        >
                          Set Default
                        </Button>
                      )}
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDeletePaymentMethod(method.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>
                Complete record of all your payments and refunds
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payments.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full border ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()} • {transaction.paymentMethod}
                        </p>
                        {transaction.therapist && (
                          <p className="text-xs text-muted-foreground">
                            Session with {transaction.therapist}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className={`font-semibold ${transaction.amount < 0 ? 'text-green-600' : 'text-foreground'}`}>
                          {transaction.amount < 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                        </p>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </Badge>
                      </div>
                      
                      {transaction.invoiceUrl && (
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDownloadInvoice(transaction.id)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscription" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Subscription</CardTitle>
              <CardDescription>
                Manage your subscription plan and billing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div>
                  <h3 className="text-lg font-semibold">{subscription.plan}</h3>
                  <p className="text-muted-foreground">
                    ${subscription.amount}/{subscription.interval}
                  </p>
                  <Badge 
                    className={`mt-2 ${
                      subscription.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {subscription.status}
                  </Badge>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Next billing</p>
                  <p className="font-medium">
                    {new Date(subscription.nextBillingDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Plan Features</h4>
                <div className="grid gap-2">
                  {subscription.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <Button 
                  onClick={() => window.location.href = '/client/billing'}
                >
                  Upgrade Subscription
                </Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  View Billing History
                </Button>
                <Button variant="outline">
                  <Send className="h-4 w-4 mr-2" />
                  Manage Subscription
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}