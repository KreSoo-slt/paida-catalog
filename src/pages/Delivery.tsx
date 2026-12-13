import { Truck, Clock, MapPin, Package } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartPanel } from '@/components/CartPanel';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const deliveryInfo = [
  {
    icon: Truck,
    title: 'Доставка по Казахстану',
    description: 'Отправляем заказы через Jet Logistik, Казпочту, inDrive и другие транспортные службы. Перевозчика можно согласовать с менеджером.',
  },
  {
    icon: MapPin,
    title: 'Доставка по Караганде',
    description: 'Доставка по городу платная. Уточните стоимость у менеджера при согласовании адреса.',
  },
  {
    icon: Package,
    title: 'Самовывоз',
    description: 'Бесплатный самовывоз со склада. Адрес и время получения уточните у менеджера.',
  },
  {
    icon: Clock,
    title: 'Сроки доставки',
    description: '1–3 рабочих дня. Точное время согласовывается с менеджером.',
  },
];

const Delivery = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container py-6">
          <Breadcrumbs items={[{ label: 'Доставка' }]} className="mb-6" />

          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Доставка</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {deliveryInfo.map((item) => (
                <div key={item.title} className="bg-card border border-border rounded-lg p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="font-semibold text-lg mb-2">{item.title}</h2>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-accent rounded-lg p-6">
              <h2 className="font-semibold text-lg mb-2">Как заказать доставку?</h2>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Добавьте товары в корзину</li>
                <li>Нажмите "Оформить в WhatsApp"</li>
                <li>Укажите адрес доставки в сообщении</li>
                <li>Мы свяжемся с вами для подтверждения</li>
              </ol>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CartPanel />
    </div>
  );
};

export default Delivery;
