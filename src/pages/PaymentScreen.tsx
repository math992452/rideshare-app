import React, { useState } from 'react';
import { CreditCard, Wallet, ArrowLeft, Check } from 'lucide-react';
import { Button, Card, Input } from '../components';

interface PaymentScreenProps {
  amount: number;
  onPaymentComplete: () => void;
  onBack: () => void;
}

export function PaymentScreen({ amount, onPaymentComplete, onBack }: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'debit_card' | 'wallet'>('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [processing, setProcessing] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      alert('Payment successful!');
      onPaymentComplete();
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft size={20} />
          Back
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Payment</h1>

        <Card className="mb-4">
          <div className="text-center py-4">
            <p className="text-sm text-gray-600">Amount to Pay</p>
            <p className="text-3xl font-bold text-gray-900">${amount.toFixed(2)}</p>
          </div>
        </Card>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => setPaymentMethod('credit_card')}
            className={`w-full p-4 rounded-lg border-2 transition-all ${
              paymentMethod === 'credit_card'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <CreditCard size={24} className="text-blue-600" />
              <div className="text-left flex-1">
                <p className="font-medium text-gray-900">Credit Card</p>
                <p className="text-sm text-gray-500">Visa, Mastercard, Amex</p>
              </div>
              {paymentMethod === 'credit_card' && <Check className="text-blue-600" />}
            </div>
          </button>

          <button
            onClick={() => setPaymentMethod('debit_card')}
            className={`w-full p-4 rounded-lg border-2 transition-all ${
              paymentMethod === 'debit_card'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <CreditCard size={24} className="text-blue-600" />
              <div className="text-left flex-1">
                <p className="font-medium text-gray-900">Debit Card</p>
                <p className="text-sm text-gray-500">Direct debit</p>
              </div>
              {paymentMethod === 'debit_card' && <Check className="text-blue-600" />}
            </div>
          </button>

          <button
            onClick={() => setPaymentMethod('wallet')}
            className={`w-full p-4 rounded-lg border-2 transition-all ${
              paymentMethod === 'wallet'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Wallet size={24} className="text-blue-600" />
              <div className="text-left flex-1">
                <p className="font-medium text-gray-900">Wallet</p>
                <p className="text-sm text-gray-500">Digital wallet balance</p>
              </div>
              {paymentMethod === 'wallet' && <Check className="text-blue-600" />}
            </div>
          </button>
        </div>

        {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
          <form onSubmit={handlePayment} className="space-y-4">
            <Input
              type="text"
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              maxLength={19}
              required
            />

            <Input
              type="text"
              label="Card Holder Name"
              placeholder="John Doe"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                label="Expiry Date"
                placeholder="MM/YY"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                maxLength={5}
                required
              />

              <Input
                type="text"
                label="CVV"
                placeholder="123"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={3}
                required
              />
            </div>

            <Button type="submit" loading={processing} className="w-full mt-6">
              Pay ${amount.toFixed(2)}
            </Button>
          </form>
        )}

        {paymentMethod === 'wallet' && (
          <div>
            <Card className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Wallet Balance</p>
              <p className="text-2xl font-bold text-gray-900">$150.00</p>
            </Card>
            <Button onClick={handlePayment} loading={processing} className="w-full">
              Pay from Wallet
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
