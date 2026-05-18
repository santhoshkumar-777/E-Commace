import React, { useState } from 'react';
import { useStore } from '../context/useStore';
import { 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  CheckCircle2,
  ChevronRight,
  MapPin,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Checkout = () => {
  const { cart, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal + (subtotal > 500 ? 0 : 25) + subtotal * 0.1;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="premium-container py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-4xl font-black mb-4">Order Confirmed!</h2>
          <p className="text-gray-500 mb-10">
            Thank you for your purchase. Your order #AG-8829 is being processed and will be shipped shortly.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => navigate('/orders')}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
            >
              Track Order
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full py-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-2xl font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="premium-container py-12">
      <h1 className="text-4xl font-black mb-12">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Progress */}
          <div className="flex items-center space-x-4 mb-12">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  step >= s ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                }`}>
                  {step > s ? <CheckCircle2 className="h-6 w-6" /> : s}
                </div>
                {s < 3 && <div className={`flex-1 h-1 rounded-full ${step > s ? 'bg-indigo-600' : 'bg-gray-100 dark:bg-gray-800'}`} />}
              </React.Fragment>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
                  <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <MapPin className="text-indigo-600" />
                    Shipping Address
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold mb-2">Full Name</label>
                      <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Email</label>
                      <input type="email" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Phone</label>
                      <input type="tel" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="+1 234 567 890" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold mb-2">Address</label>
                      <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="123 Tech Avenue" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">City</label>
                      <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="Digital City" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Postal Code</label>
                      <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" defaultValue="101010" />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Continue to Payment</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
                  <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <CreditCard className="text-indigo-600" />
                    Payment Method
                  </h3>
                  <div className="space-y-4">
                    <div className="p-6 border-2 border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CreditCard className="text-indigo-600" />
                        <div>
                          <p className="font-bold">Credit / Debit Card</p>
                          <p className="text-xs text-gray-500">Secure payment via Stripe</p>
                        </div>
                      </div>
                      <div className="w-6 h-6 border-4 border-indigo-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                      </div>
                    </div>
                    {/* Card Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold mb-2">Card Number</label>
                        <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" placeholder="**** **** **** 4444" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">Expiry Date</label>
                        <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" placeholder="MM/YY" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">CVC</label>
                        <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-4 px-6" placeholder="***" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-5 bg-gray-100 dark:bg-gray-800 rounded-2xl font-black hover:bg-gray-200 transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-[2] py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        <span>Pay ${total.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-[3rem] p-8 border border-gray-100 dark:border-gray-700 sticky top-28">
            <h3 className="text-2xl font-bold mb-8">Your Order</h3>
            <div className="max-h-64 overflow-y-auto mb-8 pr-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    <p className="text-sm font-black text-indigo-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-6 border-t dark:border-gray-700">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="font-bold">${(subtotal > 500 ? 0 : 25).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4">
                <span>Total</span>
                <span className="text-indigo-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
