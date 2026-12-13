import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CartPanel } from '@/components/CartPanel';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

const buyerInformation = {
  returns: {
    title: 'Возврат и обмен',
    sections: [
      ['Как обратиться', 'Напишите в Paida All. Укажите название товара, дату покупки и что вы хотите сделать — вернуть товар или обменять его. Если товар повреждён, можно приложить фотографию.'],
      ['Куда передать товар', 'До отправки свяжитесь с менеджером, чтобы уточнить условия для вашей покупки, адрес и способ передачи товара.'],
    ],
  },
  privacy: {
    title: 'Конфиденциальность',
    sections: [
      ['Корзина', 'Сайт сохраняет выбранные товары и их количество в браузере на вашем устройстве. Корзину можно очистить в её панели.'],
      ['Заказ через WhatsApp', 'При оформлении заказа сайт открывает WhatsApp с подготовленным списком товаров. Вы можете изменить сообщение перед отправкой. Если вы указываете адрес доставки или контактные данные, продавец получает их в переписке для согласования заказа.'],
      ['Внешние сервисы', 'Каталог загружает товары из Supabase, а изображения — с серверов, на которых они размещены. При загрузке браузер обращается к этим сервисам.'],
    ],
  },
};

export default function BuyerInformation({ topic }: { topic: keyof typeof buyerInformation }) {
  const { title, sections } = buyerInformation[topic];
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="container flex-1 py-6">
        <Breadcrumbs items={[{ label: title }]} className="mb-6" />
        <h1 className="text-3xl font-bold mb-6">{title}</h1>
        <div className="max-w-2xl space-y-6 mb-8">
          {sections.map(([heading, description]) => (
            <section key={heading}>
              <h2 className="font-semibold text-lg mb-2">{heading}</h2>
              <p className="text-muted-foreground">{description}</p>
            </section>
          ))}
          <a className="inline-block text-primary underline" href="mailto:erj1989777@gmail.com">
            erj1989777@gmail.com
          </a>
        </div>
      </main>
      <Footer />
      <CartPanel />
    </div>
  );
}
