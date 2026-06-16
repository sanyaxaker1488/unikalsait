import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  createElement,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import heroAvatar from './assets/hero-avatar-shmn-final.png';
import barbershopPreview1 from './assets/cases/barbershop-1.png';
import barbershopPreview2 from './assets/cases/barbershop-2.png';
import barbershopPreview3 from './assets/cases/barbershop-3.png';
import computerClubPreview1 from './assets/cases/computer-club-1.png';
import computerClubPreview2 from './assets/cases/computer-club-2.png';
import computerClubPreview3 from './assets/cases/computer-club-3.png';
import restaurantPreview1 from './assets/cases/restaurant-1.png';
import restaurantPreview2 from './assets/cases/restaurant-2.png';
import restaurantPreview3 from './assets/cases/restaurant-3.png';

type FadeInProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
};

type Project = {
  number: string;
  category: string;
  description: string;
  portfolioUrl: string;
  images: [string, string, string];
};

type Package = {
  number: string;
  name: string;
  description: string;
  includes: string;
};

const TELEGRAM_URL = 'https://t.me/sshimandigital';
const DEMOCASE_URL = 'https://t.me/shmndemo';
const CONTACT_URL = 'https://t.me/alexandershmn';

const portraitUrl = heroAvatar;

type MarqueeVisualKind = 'plan' | 'cards' | 'map' | 'funnel' | 'dashboard';

type MarqueeVisual = {
  accent: string;
  index: string;
  kind: MarqueeVisualKind;
  label: string;
  title: string;
};

const createMarqueeVisual = ({ accent, index, kind, label, title }: MarqueeVisual) => {
  const isLongTitle = title.length > 11;
  const titleFontSize = isLongTitle ? 25 : 28;
  const titleLetterSpacing = isLongTitle ? 0.7 : 1.2;
  const visualLayers: Record<MarqueeVisualKind, string> = {
    plan: `
      <g opacity="0.95">
        <rect x="220" y="66" width="132" height="138" rx="18" fill="rgba(215,226,234,0.08)" stroke="rgba(215,226,234,0.22)"/>
        ${[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => {
            const active = (row + col) % 3 === 0;
            return `<rect x="${236 + col * 34}" y="${88 + row * 26}" width="22" height="14" rx="5" fill="${active ? accent : 'rgba(215,226,234,0.18)'}" opacity="${active ? 0.9 : 1}"/>`;
          }).join(''),
        ).join('')}
        <path d="M236 184h82" stroke="rgba(215,226,234,0.34)" stroke-width="6" stroke-linecap="round"/>
      </g>`,
    cards: `
      <g opacity="0.96">
        <rect x="214" y="54" width="148" height="58" rx="16" fill="rgba(215,226,234,0.1)" stroke="rgba(215,226,234,0.24)"/>
        <rect x="236" y="74" width="74" height="7" rx="3.5" fill="rgba(215,226,234,0.65)"/>
        <rect x="236" y="91" width="98" height="6" rx="3" fill="rgba(215,226,234,0.24)"/>
        <rect x="234" y="130" width="148" height="58" rx="16" fill="rgba(215,226,234,0.08)" stroke="rgba(215,226,234,0.2)"/>
        <circle cx="260" cy="159" r="12" fill="${accent}" opacity="0.86"/>
        <rect x="282" y="148" width="70" height="7" rx="3.5" fill="rgba(215,226,234,0.55)"/>
        <rect x="282" y="165" width="48" height="6" rx="3" fill="rgba(215,226,234,0.22)"/>
      </g>`,
    dashboard: `
      <g opacity="0.95">
        <rect x="212" y="58" width="156" height="136" rx="18" fill="rgba(215,226,234,0.08)" stroke="rgba(215,226,234,0.2)"/>
        <path d="M236 158c18-40 31-24 46-56 13 38 26 21 44 49" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="236" y="78" width="34" height="8" rx="4" fill="rgba(215,226,234,0.55)"/>
        <rect x="236" y="174" width="100" height="7" rx="3.5" fill="rgba(215,226,234,0.26)"/>
      </g>`,
    funnel: `
      <g opacity="0.95">
        <path d="M216 72h152l-24 36H240z" fill="rgba(215,226,234,0.12)" stroke="rgba(215,226,234,0.22)"/>
        <path d="M244 124h96l-20 34h-56z" fill="${accent}" opacity="0.72"/>
        <path d="M272 176h40" stroke="rgba(215,226,234,0.55)" stroke-width="10" stroke-linecap="round"/>
        <circle cx="220" cy="202" r="7" fill="rgba(215,226,234,0.42)"/>
        <circle cx="292" cy="202" r="7" fill="${accent}" opacity="0.8"/>
        <circle cx="364" cy="202" r="7" fill="rgba(215,226,234,0.42)"/>
      </g>`,
    map: `
      <g opacity="0.95">
        <circle cx="246" cy="96" r="23" fill="rgba(215,226,234,0.1)" stroke="${accent}" stroke-width="3"/>
        <circle cx="334" cy="116" r="17" fill="rgba(215,226,234,0.1)" stroke="rgba(215,226,234,0.28)" stroke-width="2"/>
        <circle cx="286" cy="178" r="28" fill="rgba(215,226,234,0.08)" stroke="rgba(215,226,234,0.26)" stroke-width="2"/>
        <path d="M267 103l50 10M325 130l-25 30M275 160l-18-43" stroke="rgba(215,226,234,0.34)" stroke-width="3"/>
        <rect x="224" y="214" width="122" height="7" rx="3.5" fill="rgba(215,226,234,0.22)"/>
      </g>`,
  };

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="420" height="270" viewBox="0 0 420 270">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="420" y2="270">
          <stop offset="0" stop-color="#0C0C0C"/>
          <stop offset="0.56" stop-color="#101923"/>
          <stop offset="1" stop-color="#1A101D"/>
        </linearGradient>
        <radialGradient id="aura" cx="75%" cy="25%" r="70%">
          <stop offset="0" stop-color="${accent}" stop-opacity="0.55"/>
          <stop offset="0.52" stop-color="${accent}" stop-opacity="0.13"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
        <linearGradient id="textShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#0C0C0C" stop-opacity="0.72"/>
          <stop offset="0.72" stop-color="#0C0C0C" stop-opacity="0.5"/>
          <stop offset="1" stop-color="#0C0C0C" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="visualSafe">
          <rect x="210" y="22" width="186" height="90" rx="18"/>
        </clipPath>
      </defs>
      <rect width="420" height="270" rx="24" fill="url(#bg)"/>
      <rect width="420" height="270" rx="24" fill="url(#aura)"/>
      <circle cx="360" cy="38" r="86" fill="${accent}" opacity="0.18" filter="url(#soft)"/>
      <path d="M34 42h352M34 228h352" stroke="rgba(215,226,234,0.08)"/>
      <path d="M42 60h96" stroke="rgba(215,226,234,0.25)" stroke-width="8" stroke-linecap="round"/>
      <path d="M42 88h62" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
      <g transform="translate(108 -72) scale(0.58)" opacity="0.86" clip-path="url(#visualSafe)">
        ${visualLayers[kind]}
      </g>
      <rect x="26" y="106" width="286" height="74" rx="16" fill="url(#textShade)"/>
      <text x="42" y="136" fill="#D7E2EA" font-family="Kanit, Arial, sans-serif" font-size="${titleFontSize}" font-weight="800" letter-spacing="${titleLetterSpacing}">${title}</text>
      <text x="42" y="166" fill="#D7E2EA" font-family="Manrope, Arial, sans-serif" font-size="13" font-weight="600" opacity="0.64" letter-spacing="2.4">${label}</text>
      <text x="42" y="216" fill="#D7E2EA" font-family="Kanit, Arial, sans-serif" font-size="42" font-weight="900" opacity="0.13" letter-spacing="3">${index}</text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const marqueeImages = [
  { index: '01', title: 'Контент', label: 'идеи и ролики', kind: 'cards', accent: '#BBCCD7' },
  { index: '02', title: 'Профиль', label: 'упаковка страницы', kind: 'dashboard', accent: '#B600A8' },
  { index: '03', title: 'Съёмка', label: 'ТЗ и сценарии', kind: 'plan', accent: '#BE4C00' },
  { index: '04', title: 'Соцсети', label: 'ведение и публикации', kind: 'map', accent: '#7621B0' },
  { index: '05', title: 'Заявка', label: 'кнопки и форма', kind: 'funnel', accent: '#BBCCD7' },
  { index: '06', title: 'Автоматизация', label: 'бот и уведомления', kind: 'dashboard', accent: '#B600A8' },
  { index: '07', title: 'Возврат', label: 'повторные касания', kind: 'map', accent: '#BE4C00' },
  { index: '08', title: 'Разбор', label: 'где теряются обращения', kind: 'plan', accent: '#7621B0' },
  { index: '09', title: 'Доверие', label: 'смыслы и доказательства', kind: 'cards', accent: '#BBCCD7' },
  { index: '10', title: 'Путь клиента', label: 'от просмотра к действию', kind: 'funnel', accent: '#B600A8' },
].map((card) => createMarqueeVisual(card as MarqueeVisual));

const aboutDecor = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    className:
      'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    className:
      'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    className:
      'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    className:
      'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

const services = [
  {
    number: '01',
    name: 'Разбор',
    description:
      'Анализирую бизнес, рынок, конкурентов, сайт, соцсети и путь клиента. Нахожу места, где теряется доверие или заявка.',
  },
  {
    number: '02',
    name: 'Контент и соцсети',
    description:
      'Придумываю идеи, рубрики, сценарии, даю ТЗ на съёмку, монтирую ролики и помогаю вести соцсети регулярно.',
  },
  {
    number: '03',
    name: 'Упаковка',
    description:
      'Помогаю оформить профиль или страницу: описание, закрепы, актуальное, кнопки, CTA, ссылка и визуальная структура.',
  },
  {
    number: '04',
    name: 'Путь к заявке',
    description:
      'Проверяю, понятно ли человеку после контента, куда нажать, как написать и где оставить заявку.',
  },
  {
    number: '05',
    name: 'Автоматизация',
    description:
      'Подключаю простые инструменты: форму, мессенджер, бота, уведомления, таблицу заявок и возврат клиентов.',
  },
];

const workProcess = [
  {
    number: '01',
    name: 'Разбор',
    description:
      'Изучаю бизнес, продукт, рынок, конкурентов, сайт, соцсети и текущий путь клиента.',
  },
  {
    number: '02',
    name: 'Система',
    description:
      'Собираю основу: смыслы, рубрики, идеи, форматы, контент-план и логику ведения соцсетей.',
  },
  {
    number: '03',
    name: 'Съёмка',
    description:
      'Готовлю сценарии и подробное ТЗ: что снять, какие кадры нужны, какие фразы сказать и какой результат показать.',
  },
  {
    number: '04',
    name: 'Контент',
    description:
      'Монтирую ролики, помогаю с публикациями и ведением соцсетей. Контент выходит не хаотично, а под задачу бизнеса.',
  },
  {
    number: '05',
    name: 'Заявка',
    description:
      'Проверяю путь к обращению. При необходимости подключаю форму, кнопку, мессенджер, бота, уведомления или таблицу заявок.',
  },
];

const packages: Package[] = [
  {
    number: '01',
    name: 'Точка обращения',
    description:
      'Для бизнеса, у которого уже есть сайт, соцсети или трафик, но путь к заявке слабый.',
    includes:
      'аудит, CTA, кнопки, ссылка, форма, мессенджер, простая таблица заявок.',
  },
  {
    number: '02',
    name: 'Контент под обращения',
    description:
      'Для бизнеса, которому нужно регулярно вести соцсети и делать контент под доверие, интерес и заявки.',
    includes:
      'идеи, сценарии, ТЗ на съёмку, монтаж, публикации, контент-план, ведение соцсетей.',
  },
  {
    number: '03',
    name: 'Контент + заявки',
    description:
      'Комплексный пакет: контент, упаковка профиля и простая система обработки обращений.',
    includes:
      'контент, профиль, точка заявки, форма/бот/мини-страница, уведомления, таблица, мини-отчёт.',
  },
];

const projects: Project[] = [
  {
    number: '01',
    category: 'БАРБЕРШОП',
    description:
      'Показать уровень мастеров, атмосферу места и результат стрижки через нативный короткий ролик.',
    portfolioUrl: 'https://t.me/shmndemo/4',
    images: [barbershopPreview1, barbershopPreview2, barbershopPreview3],
  },
  {
    number: '02',
    category: 'КОМПЬЮТЕРНЫЙ КЛУБ',
    description:
      'Показать клуб через юмор, лайфстайл и ситуации, в которых аудитория узнаёт себя.',
    portfolioUrl: 'https://t.me/shmndemo/12',
    images: [computerClubPreview1, computerClubPreview2, computerClubPreview3],
  },
  {
    number: '03',
    category: 'РЕСТОРАН',
    description:
      'Усилить личный бренд ресторатора и привлечь аудиторию через короткие экспертные видео.',
    portfolioUrl: 'https://t.me/shmndemo/9',
    images: [restaurantPreview1, restaurantPreview2, restaurantPreview3],
  },
];

function FadeIn({
  as = 'div',
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  ...props
}: FadeInProps) {
  const MotionTag = motion.create(as);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: 'translate3d(0, 0, 0)',
    transition: inactiveTransition,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const withinX = event.clientX >= rect.left - padding && event.clientX <= rect.right + padding;
      const withinY = event.clientY >= rect.top - padding && event.clientY <= rect.bottom + padding;

      if (withinX && withinY) {
        const x = (event.clientX - centerX) / strength;
        const y = (event.clientY - centerY) / strength;
        setStyle({
          transform: `translate3d(${x}px, ${y}px, 0)`,
          transition: activeTransition,
        });
      } else {
        setStyle({
          transform: 'translate3d(0, 0, 0)',
          transition: inactiveTransition,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeTransition, inactiveTransition, padding, strength]);

  return (
    <div ref={ref} style={{ ...style, willChange: 'transform' }}>
      {children}
    </div>
  );
}

function ContactButton({ children = 'Связаться' }: { children?: ReactNode }) {
  return (
    <a
      href={CONTACT_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-flex shrink-0 rounded-full px-5 py-3 text-[0.66rem] font-semibold uppercase leading-none tracking-[0.14em] text-white outline outline-2 outline-offset-[-3px] outline-white transition-opacity duration-200 hover:opacity-80 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
      }}
    >
      {children}
    </a>
  );
}

function LiveProjectButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-semibold uppercase leading-none tracking-[0.14em] text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
    >
      Смотреть
    </a>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <p
      ref={ref}
      className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-[1.68] text-[#D7E2EA]"
    >
      {text.split('').map((char, index) => (
        <AnimatedCharacter
          key={`${char}-${index}`}
          char={char}
          index={index}
          total={text.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function AnimatedCharacter({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(start + 0.12, 1);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}

function HeroSection() {
  const navItems = [
    { label: 'Главная', href: '#hero' },
    { label: 'Что делаю', href: '#services', mobileHidden: true },
    { label: 'Пакеты', href: '#packages' },
    { label: 'Кейсы', href: '#projects' },
    { label: 'Разбор', href: '#audit' },
    { label: 'Контакт', href: CONTACT_URL },
  ];

  return (
    <section id="hero" className="relative flex min-h-[100dvh] flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn
        as="nav"
        delay={0}
        x={0}
        y={-20}
        className="relative z-30 flex justify-between gap-3 px-5 pt-6 text-[0.68rem] font-semibold uppercase leading-none tracking-[0.14em] text-[#D7E2EA] sm:px-6 sm:text-sm md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
      >
        {navItems.map((item) => (
          (() => {
            const isExternal = item.href.startsWith('http');

            return (
              <a
                key={item.href}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className={`inline-flex cursor-pointer transition duration-200 hover:opacity-70 active:translate-y-[1px] active:scale-95 ${item.mobileHidden ? 'hidden sm:inline-flex' : ''}`}
              >
                {item.label}
              </a>
            );
          })()
        ))}
      </FadeIn>

      <FadeIn
        delay={0.15}
        y={40}
        className="mt-10 w-full overflow-hidden sm:mt-4 md:-mt-5"
      >
        <h1 className="hero-heading pointer-events-none w-full whitespace-nowrap text-[16vw] font-black uppercase leading-none tracking-[0.075em] sm:text-[15vw] sm:tracking-[0.04em] md:text-[16vw] lg:text-[17.5vw]">
          SHMN
        </h1>
      </FadeIn>

      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-[43%] top-1/2 z-10 w-[260px] -translate-x-1/2 -translate-y-1/2 sm:left-1/2 sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img
            src={portraitUrl}
            alt="SHMN"
            className="block w-full select-none object-contain"
            draggable="false"
          />
        </Magnet>
      </FadeIn>

      <div className="mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <div className="max-w-[150px] pb-8 text-[#D7E2EA] sm:max-w-[280px] sm:pb-10 md:max-w-[390px] md:pb-12 lg:pb-14">
            <p className="text-[clamp(0.72rem,1.35vw,1.45rem)] font-medium uppercase leading-[1.34] tracking-[0.095em] sm:leading-[1.3]">
              помогаю бизнесу получать больше обращений из соцсетей и сайта
            </p>
            <p className="mt-4 hidden text-[0.9rem] font-normal leading-[1.72] text-[#D7E2EA]/68 sm:block md:text-[1.05rem]">
              Контент, упаковка страницы и путь к заявке: от идеи ролика до формы, мессенджера или простой автоматизации.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton>Получить разбор</ContactButton>
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeRow({
  images,
  direction,
}: {
  images: string[];
  direction: 'left' | 'right';
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const element = sectionRef.current;
      if (!element) return;

      const sectionTop = element.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const movement = direction === 'right' ? offset - 200 : -(offset - 200);
  const repeatedImages = [...images, ...images, ...images];

  return (
    <div ref={sectionRef} className="overflow-hidden">
      <div
        className="flex gap-3"
        style={{
          transform: `translateX(${movement}px)`,
          willChange: 'transform',
        }}
      >
        {repeatedImages.map((src, index) => (
          <img
            key={`${src}-${index}`}
            src={src}
            alt=""
            loading="lazy"
            className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}

function MarqueeSection() {
  return (
    <section className="bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <MarqueeRow images={marqueeImages.slice(0, 5)} direction="right" />
        <MarqueeRow images={marqueeImages.slice(5)} direction="left" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {aboutDecor.map((item) => (
        <FadeIn
          key={item.src}
          delay={item.delay}
          duration={0.9}
          x={item.x}
          y={0}
          className={`pointer-events-none absolute ${item.className}`}
        >
          <img src={item.src} alt="" className="w-full select-none" draggable="false" />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            Обо мне
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text="Я помогаю бизнесу связать контент, упаковку страницы и обращения в одну понятную систему. Не просто ролики, сайты или боты — а путь, где клиент видит ценность, доверяет и понимает, как оставить заявку." />
          <ContactButton />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28">
          Что делаю
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn
            key={service.number}
            delay={index * 0.1}
            y={30}
            className="flex items-start gap-6 border-t border-[rgba(12,12,12,0.15)] py-8 last:border-b sm:gap-10 sm:py-10 md:gap-14 md:py-12"
          >
            <span className="min-w-[96px] text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#0C0C0C] sm:min-w-[140px] md:min-w-[180px]">
              {service.number}
            </span>
            <div className="pt-1 sm:pt-3 md:pt-6">
              <h3 className="mb-3 text-[clamp(1rem,2.2vw,2.1rem)] font-semibold uppercase leading-tight tracking-[0.01em] text-[#0C0C0C]">
                {service.name}
              </h3>
              <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-normal leading-[1.7] text-[#0C0C0C] opacity-60">
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function WorkProcessSection() {
  return (
    <section id="process" className="bg-white px-5 pb-20 sm:px-8 sm:pb-24 md:px-10 md:pb-32">
      <FadeIn delay={0} y={40}>
        <h2 className="mb-16 text-center text-[clamp(2.75rem,10vw,140px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28">
          Как проходит работа
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {workProcess.map((step, index) => (
          <FadeIn
            key={step.number}
            delay={index * 0.1}
            y={30}
            className="flex items-start gap-6 border-t border-[rgba(12,12,12,0.15)] py-8 last:border-b sm:gap-10 sm:py-10 md:gap-14 md:py-12"
          >
            <span className="min-w-[96px] text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#0C0C0C] sm:min-w-[140px] md:min-w-[180px]">
              {step.number}
            </span>
            <div className="pt-1 sm:pt-3 md:pt-6">
              <h3 className="mb-3 text-[clamp(1rem,2.2vw,2.1rem)] font-semibold uppercase leading-tight tracking-[0.01em] text-[#0C0C0C]">
                {step.name}
              </h3>
              <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-normal leading-[1.7] text-[#0C0C0C] opacity-60">
                {step.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section id="packages" className="bg-white px-5 pt-8 pb-20 sm:px-8 sm:pt-10 sm:pb-24 md:px-10 md:pt-12 md:pb-28">
      <FadeIn delay={0} y={40}>
        <h2 className="mb-14 text-center text-[clamp(3rem,12vw,150px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-16 md:mb-20">
          Пакеты
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl border-t border-[rgba(12,12,12,0.15)]">
        {packages.map((item, index) => (
          <FadeIn
            key={item.number}
            delay={index * 0.08}
            y={24}
            className="grid gap-5 border-b border-[rgba(12,12,12,0.15)] py-7 text-[#0C0C0C] md:grid-cols-[120px_minmax(180px,0.8fr)_minmax(260px,1.25fr)_auto] md:items-center md:gap-8 md:py-8"
          >
            <span className="text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-none">
              {item.number}
            </span>
            <div>
              <h3 className="[font-family:var(--font-display)] text-[clamp(1.22rem,2.35vw,2.15rem)] font-bold uppercase leading-[1.08] tracking-[0.02em]">
                {item.name}
              </h3>
              <p className="mt-4 text-[0.98rem] font-medium leading-[1.72] tracking-[0.005em] text-[#0C0C0C]/68 md:hidden">
                {item.description}
              </p>
            </div>
            <div className="max-w-2xl">
              <p className="hidden text-[clamp(1rem,1.32vw,1.18rem)] font-medium leading-[1.7] tracking-[0.005em] text-[#0C0C0C]/68 md:block">
                {item.description}
              </p>
              <p className="mt-3 text-[clamp(0.94rem,1.16vw,1.04rem)] font-medium leading-[1.68] tracking-[0.004em] text-[#0C0C0C]/52">
                Входит: {item.includes}
              </p>
            </div>
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit rounded-full border-2 border-[#0C0C0C] px-7 py-3 text-xs font-semibold uppercase leading-none tracking-[0.14em] text-[#0C0C0C] transition-colors duration-200 hover:bg-[#0C0C0C] hover:text-white"
            >
              Обсудить
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function AuditSection() {
  return (
    <section id="audit" className="bg-white px-5 pb-24 sm:px-8 sm:pb-28 md:px-10 md:pb-36">
      <FadeIn
        y={30}
        className="mx-auto grid max-w-6xl gap-8 border-y border-[rgba(12,12,12,0.15)] py-10 text-[#0C0C0C] md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:items-center md:py-12"
      >
        <div>
          <h2 className="max-w-4xl text-[clamp(1.85rem,4.85vw,4.9rem)] font-black uppercase leading-[1.08] tracking-[0.012em]">
            Бесплатно покажу 3 места, где вы теряете обращения
          </h2>
          <p className="mt-6 max-w-2xl text-[clamp(0.95rem,1.35vw,1.15rem)] font-normal leading-[1.7] text-[#0C0C0C]/60">
            Посмотрю ваш профиль, сайт или страницу как обычный клиент: что непонятно, где слабая подача, что хуже конкурентов и куда может теряться заявка.
          </p>
        </div>

        <div className="flex flex-col items-start gap-6 md:items-end">
          <ul className="w-full max-w-sm space-y-3 text-sm font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#0C0C0C]/60 md:text-right">
            <li>профиль / сайт</li>
            <li>контент / подача</li>
            <li>кнопки / форма / мессенджер</li>
          </ul>
          <ContactButton>Получить разбор</ContactButton>
        </div>
      </FadeIn>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={ref} className="h-[85vh]">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="sticky top-24 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:top-32 md:rounded-[60px] md:p-8"
      >
        <div className="relative mb-6 flex min-h-[clamp(72px,10vw,140px)] flex-wrap items-center gap-4 text-[#D7E2EA] md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none">
              {project.number}
            </span>
            <div className="max-w-[250px] sm:max-w-[360px]">
              <span className="block text-[1.12rem] font-semibold uppercase leading-none tracking-[0.12em] sm:text-[1.32rem]">
                {project.category}
              </span>
              <p className="mt-3 hidden max-w-[350px] text-[1.02rem] font-normal leading-[1.72] text-[#D7E2EA]/66 md:block">
                {project.description}
              </p>
            </div>
          </div>
          <div className="flex w-full justify-center sm:absolute sm:left-[64%] sm:w-auto sm:-translate-x-1/2">
            <LiveProjectButton href={project.portfolioUrl} />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-[40%_60%]">
          <div className="grid gap-3">
            <img
              src={project.images[0]}
              alt=""
              loading="lazy"
              className="h-[clamp(130px,16vw,230px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            />
            <img
              src={project.images[1]}
              alt=""
              loading="lazy"
              className="h-[clamp(160px,22vw,340px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
          <img
            src={project.images[2]}
            alt=""
            loading="lazy"
            className="h-full min-h-[320px] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
          />
        </div>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <div className="mb-16 text-center sm:mb-20 md:mb-28">
          <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            Кейсы
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm font-medium uppercase leading-[1.75] tracking-[0.16em] text-[#D7E2EA]/55 sm:text-base">
            Примеры контента, который работает на внимание, доверие и обращение.
          </p>
        </div>
      </FadeIn>

      <div id="contact" className="mx-auto max-w-6xl">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  );
}

function FooterSection() {
  const footerNav = [
    { label: 'Главная', href: '#hero' },
    { label: 'Что делаю', href: '#services' },
    { label: 'Пакеты', href: '#packages' },
    { label: 'Кейсы', href: '#projects' },
    { label: 'Разбор', href: '#audit' },
    { label: 'Контакт', href: CONTACT_URL },
    { label: 'Telegram', href: TELEGRAM_URL },
  ];

  const footerLinks = [
    { label: 'Telegram ↗', href: TELEGRAM_URL },
    { label: 'Демокейс ↗', href: DEMOCASE_URL },
    { label: 'Связаться ↗', href: CONTACT_URL },
  ];

  return (
    <footer className="bg-[#0C0C0C] px-5 pt-16 pb-8 text-[#D7E2EA] sm:px-8 sm:pt-20 md:px-10 md:pt-24">
      <div className="grid gap-14 border-t border-[#D7E2EA]/15 pt-10 md:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.55fr)] md:gap-16">
        <nav aria-label="Нижняя навигация" className="max-w-4xl">
          <span className="mb-6 block text-xs font-semibold uppercase leading-none tracking-[0.22em] text-[#D7E2EA]/45">
            Навигация
          </span>
          <div className="flex flex-col">
            {footerNav.map((item) => {
              const isExternal = item.href.startsWith('http');

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="group border-b border-[#D7E2EA]/10 py-3 text-[clamp(2rem,5.1vw,4.9rem)] font-black uppercase leading-none tracking-tight transition-colors duration-200 hover:text-white"
                >
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-2">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex flex-col justify-between gap-12 md:min-h-[430px]">
          <div>
            <span className="mb-6 block text-xs font-semibold uppercase leading-none tracking-[0.22em] text-[#D7E2EA]/45">
              SHMN
            </span>
            <h2 className="max-w-sm text-[clamp(1.65rem,3vw,3.2rem)] font-black uppercase leading-none tracking-tight">
              Контент, упаковка и обращения для бизнеса
            </h2>

            <div className="mt-10 flex flex-col items-start gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[clamp(1rem,1.6vw,1.35rem)] font-semibold uppercase leading-none tracking-[0.14em] text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="max-w-md">
            <p className="text-[clamp(0.95rem,1.25vw,1.15rem)] font-medium leading-[1.7] tracking-[0.01em] text-[#D7E2EA]/68">
              Помогаю бизнесу выстроить путь от просмотра контента до заявки:
              понятная подача, точка обращения и простая автоматизация.
            </p>
            <p className="mt-8 max-w-sm text-[0.8rem] font-semibold uppercase leading-[1.7] tracking-[0.16em] text-[#D7E2EA]/55">
              Контент должен вести к действию, а не просто заполнять ленту.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-4 border-t border-[#D7E2EA]/15 pt-6 text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#D7E2EA]/60 sm:grid-cols-3 sm:items-center">
        <span>© 2026 SHMN</span>
        <a
          href="#hero"
          className="transition-opacity duration-200 hover:opacity-70 sm:text-center"
        >
          Наверх ↑
        </a>
        <span className="sm:text-right">Доступен к новым проектам</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <main className="overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <WorkProcessSection />
      <PackagesSection />
      <AuditSection />
      <ProjectsSection />
      <FooterSection />
    </main>
  );
}

export default App;
