import { CreditCard, Banknote, Building } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartPanel } from '@/components/CartPanel';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const paymentMethods = [
  {
    icon: Banknote,
    title: 'Наличный расчёт',
    description: 'Оплатите товар наличными при получении.',
  },
  {
    icon: Building,
    title: 'Безналичный расчёт',
    description: 'Запросите у менеджера счёт для оплаты банковским переводом.',
  },
  {
    icon: CreditCard,
    title: 'Удалённая оплата',
    description: 'Свяжитесь с менеджером, чтобы согласовать способ оплаты заказа дистанционно.',
  },
];

const Payment = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container py-6">
          <Breadcrumbs items={[{ label: 'Оплата' }]} className="mb-6" />

          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Способы оплаты</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paymentMethods.map((method) => (
                <div key={method.title} className="bg-card border border-border rounded-lg p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <method.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="font-semibold text-lg mb-2">{method.title}</h2>
                  <p className="text-muted-foreground">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CartPanel />
    </div>
  );
};

export default Payment;
