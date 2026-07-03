import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  ChevronRight,
  Clock3,
  Home,
  Leaf,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Trees,
  UtilityPole,
} from 'lucide-react';
import './styles.css';

const houseTypes = [
  {
    title: 'Дом 112 м2',
    price: 'от 8,9 млн ₽',
    details: ['3 спальни', '2 санузла', 'участок от 7 соток'],
  },
  {
    title: 'Дом 148 м2',
    price: 'от 11,7 млн ₽',
    details: ['4 спальни', 'терраса', 'мастер-спальня'],
  },
  {
    title: 'Дом 184 м2',
    price: 'от 14,6 млн ₽',
    details: ['5 комнат', 'кабинет', 'гараж или навес'],
  },
];

const advantages = [
  {
    icon: Trees,
    title: 'Лес рядом с домом',
    text: 'Поселок расположен у зеленого массива, вдали от плотной городской застройки.',
  },
  {
    icon: UtilityPole,
    title: 'Коммуникации готовы',
    text: 'Электричество, вода, дороги и освещение предусмотрены до момента заселения.',
  },
  {
    icon: ShieldCheck,
    title: 'Закрытая территория',
    text: 'Контроль въезда, единый стиль фасадов и понятные правила поселка.',
  },
  {
    icon: MapPin,
    title: 'Удобный выезд',
    text: 'До города можно доехать без сложных пересадок и лишнего времени в пути.',
  },
];

const infrastructure = [
  'Детская площадка и прогулочные маршруты',
  'Гостевая парковка у общественных зон',
  'Пункты выдачи и магазины в 7 минутах',
  'Школа, сад и медцентр поблизости',
  'Управляющая компания на территории',
];

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <main>
      <section className="hero" id="top">
        <header className="nav" aria-label="Основная навигация">
          <a className="brand" href="#top" aria-label="Лесной квартал">
            <span className="brand-mark">
              <Leaf size={18} strokeWidth={2.5} />
            </span>
            <span>Лесной квартал</span>
          </a>
          <nav>
            <a href="#homes">Дома</a>
            <a href="#place">Локация</a>
            <a href="#buy">Покупка</a>
            <a href="#contact">Контакты</a>
          </nav>
          <a className="nav-phone" href="tel:+79990000000">
            <Phone size={16} />
            +7 999 000-00-00
          </a>
        </header>

        <div className="hero-content">
          <p className="eyebrow">Коттеджный поселок у леса</p>
          <h1>Дом для жизни за городом без компромисса по комфорту</h1>
          <p className="hero-copy">
            Современные коттеджи с участками, готовыми коммуникациями и семейной
            инфраструктурой. Подберите планировку и забронируйте просмотр поселка.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">
              Получить подборку
              <ArrowRight size={18} />
            </a>
            <a className="button secondary" href="#homes">
              Смотреть дома
              <ChevronRight size={18} />
            </a>
          </div>
          <div className="hero-metrics" aria-label="Ключевые параметры поселка">
            <span>
              <strong>42</strong>
              домовладения
            </span>
            <span>
              <strong>7-14</strong>
              соток
            </span>
            <span>
              <strong>25 мин</strong>
              до города
            </span>
          </div>
        </div>
      </section>

      <section className="section intro" aria-label="О поселке">
        <div>
          <p className="section-label">О проекте</p>
          <h2>Поселок, в котором уже продумана повседневная жизнь</h2>
        </div>
        <p>
          Лесной квартал рассчитан на постоянное проживание: приватные участки,
          тихие улицы, прогулочные зоны и инженерия, которая не требует от
          покупателя заниматься стройкой с нуля.
        </p>
      </section>

      <section className="features-grid section">
        {advantages.map((item) => (
          <article className="feature" key={item.title}>
            <item.icon size={28} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="section homes" id="homes">
        <div className="section-heading">
          <p className="section-label">Планировки</p>
          <h2>Три формата домов для разных сценариев жизни</h2>
        </div>
        <div className="house-grid">
          {houseTypes.map((house) => (
            <article className="house-card" key={house.title}>
              <div className="house-visual">
                <Home size={46} />
              </div>
              <div className="house-body">
                <h3>{house.title}</h3>
                <p className="price">{house.price}</p>
                <ul>
                  {house.details.map((detail) => (
                    <li key={detail}>
                      <Check size={16} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section location" id="place">
        <div className="location-panel">
          <p className="section-label">Локация</p>
          <h2>Тишина леса и городская доступность в одном маршруте</h2>
          <p>
            Поселок находится на комфортном удалении от города: достаточно
            близко для ежедневных дел и достаточно далеко, чтобы дома было тихо.
          </p>
          <div className="route-list">
            <span>
              <Clock3 size={18} />
              25 минут до центра района
            </span>
            <span>
              <Ruler size={18} />
              4 км до школы и детского сада
            </span>
            <span>
              <Bath size={18} />
              12 минут до фитнеса и бассейна
            </span>
          </div>
        </div>
        <div className="map-card" aria-label="Схематичная карта поселка">
          <div className="map-road"></div>
          <div className="map-pin home-one"></div>
          <div className="map-pin home-two"></div>
          <div className="map-pin home-three"></div>
          <span className="map-label forest">Лес</span>
          <span className="map-label entry">Въезд</span>
          <span className="map-label village">КП</span>
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="section-label">Инфраструктура</p>
          <h2>Все базовое для семьи уже рядом</h2>
        </div>
        <ul className="infrastructure">
          {infrastructure.map((item) => (
            <li key={item}>
              <Check size={18} />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="section buy" id="buy">
        <div className="section-heading">
          <p className="section-label">Как купить</p>
          <h2>Понятный путь от выбора участка до ключей</h2>
        </div>
        <div className="steps">
          {['Подбор дома и участка', 'Экскурсия по поселку', 'Бронь и договор', 'Строительство или заселение'].map(
            (step, index) => (
              <article className="step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step}</h3>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="section contact">
          <div className="contact-copy">
            <p className="section-label">Заявка</p>
            <h2>Получите актуальные цены, генплан и свободные участки</h2>
            <p>
              Менеджер уточнит бюджет и желаемую площадь, после чего отправит
              подборку домов и предложит удобное время просмотра.
            </p>
            <div className="contact-facts">
              <span>
                <BedDouble size={18} />
                Планировки под семью
              </span>
              <span>
                <ShieldCheck size={18} />
                Проверенные документы
              </span>
            </div>
          </div>
          <form className="lead-form" onSubmit={handleSubmit}>
            <label>
              Имя
              <input type="text" name="name" placeholder="Как к вам обращаться" required />
            </label>
            <label>
              Телефон
              <input type="tel" name="phone" placeholder="+7 999 000-00-00" required />
            </label>
            <label>
              Интересующий формат
              <select name="format" defaultValue="" required>
                <option value="" disabled>
                  Выберите вариант
                </option>
                <option>Дом до 120 м2</option>
                <option>Дом 120-160 м2</option>
                <option>Дом от 160 м2</option>
              </select>
            </label>
            <button className="button primary form-button" type="submit">
              Отправить заявку
              <ArrowRight size={18} />
            </button>
            {isSubmitted && (
              <p className="form-success" role="status">
                Заявка принята. Менеджер свяжется с вами в ближайшее время.
              </p>
            )}
            <p className="policy">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
