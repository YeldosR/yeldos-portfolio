export type Language = 'en' | 'ru' | 'kk';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
];

export const GITHUB_PROFILE_URL = 'https://github.com/YeldosR';
export const CONTACT_EMAIL = 'el_rustembek@kbtu.kz';

export interface Translation {
  nav: {
    home: string;
    about: string;
    education: string;
    experience: string;
    skills: string;
    projects: string;
    goals: string;
    contact: string;
  };
  hero: {
    heading: string;
    role: string;
    intro: string;
    viewProjects: string;
    contactMe: string;
    photoAlt: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    interestsTitle: string;
    interests: string[];
  };
  education: {
    heading: string;
    degree: string;
    university: string;
    year: string;
    description: string;
    schoolTitle: string;
    school: string;
  };
  experience: {
    heading: string;
    company: string;
    position: string;
    duration: string;
    description: string;
    techLabel: string;
  };
  skills: {
    heading: string;
    subtitle: string;
    groups: {
      title: string;
      items: string[];
    }[];
  };
  projects: {
    heading: string;
    subtitle: string;
    techLabel: string;
    githubButton: string;
    githubPlaceholderNote: string;
    list: {
      title: string;
      description: string;
      tech: string[];
    }[];
  };
  goals: {
    heading: string;
    subtitle: string;
    items: string[];
  };
  contact: {
    heading: string;
    subtitle: string;
    github: string;
    githubNote: string;
    email: string;
    location: string;
    locationValue: string;
  };
  footer: {
    rights: string;
    privacyTitle: string;
    privacy: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      goals: 'Goals',
      contact: 'Contact',
    },
    hero: {
      heading: 'Rustembek Yeldos',
      role: 'Information Systems Student | Aspiring Frontend Developer',
      intro:
        'Second-year Information Systems student at KBTU. I build clean, useful web interfaces and explore different areas of programming, from frontend development to data analytics and cloud technologies.',
      viewProjects: 'View Projects',
      contactMe: 'Contact Me',
      photoAlt: 'Photo placeholder for Rustembek Yeldos',
    },
    about: {
      heading: 'About Me',
      paragraphs: [
        'I am a second-year student at the Kazakh-British Technical University (KBTU) studying Information Systems. I am at the beginning of my journey in software development and I learn new things every day.',
        'I am most interested in frontend and web development, and I also enjoy exploring data analytics, cloud technologies and other areas of programming to understand where I can grow the most.',
      ],
      interestsTitle: 'Career interests',
      interests: [
        'Frontend and web development',
        'Data analytics',
        'Cloud technologies',
        'Exploring different areas of programming',
      ],
    },
    education: {
      heading: 'Education',
      degree: "Bachelor's degree in Information Systems (second year)",
      university: 'Kazakh-British Technical University (KBTU)',
      year: '2nd year',
      description:
        'Studying information systems: software development, databases, web technologies and the mathematical foundations behind them.',
      schoolTitle: 'Previous education',
      school: 'Gymnasium No. 1 named after Kaltay Mukhamedzhanov, Kyzylorda, Kazakhstan',
    },
    experience: {
      heading: 'Experience',
      company: 'TANSU LLP',
      position: 'Summer Intern',
      duration: '1 month',
      description:
        'Assisted the development team with corporate website development using Microsoft SharePoint and SPFx (SharePoint Framework).',
      techLabel: 'Technologies',
    },
    skills: {
      heading: 'Skills',
      subtitle: 'Technologies and subjects I am currently learning and practicing.',
      groups: [
        {
          title: 'Programming and Web Development',
          items: ['JavaScript', 'TypeScript', 'React', 'PHP', 'SQL'],
        },
        {
          title: 'Mathematical and Analytical Foundations',
          items: ['Mathematical Analysis', 'Statistics and Probability', 'Linear Algebra'],
        },
      ],
    },
    projects: {
      heading: 'Projects',
      subtitle: 'Educational projects I have built while learning.',
      techLabel: 'Technologies',
      githubButton: 'View on GitHub',
      githubPlaceholderNote: 'Temporary placeholder link — repository URL will be added later.',
      list: [
        {
          title: 'Smart Campus Room Availability Checker',
          description:
            'A web application for checking classroom availability and validating room bookings. It helps users identify available rooms and understand why a booking may be rejected.',
          tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
        },
        {
          title: 'My Finance Tracker',
          description:
            'A personal finance tracking application for recording income and expenses. It uses browser Local Storage to save transaction data.',
          tech: ['JavaScript', 'Local Storage'],
        },
      ],
    },
    goals: {
      heading: 'Future Goals',
      subtitle: 'What I am working towards.',
      items: [
        'Improve my programming and software development skills.',
        'Develop stronger frontend skills with React and TypeScript.',
        'Explore data analytics and learn how to work with data.',
        'Study cloud technologies and understand cloud infrastructure.',
        'Explore different areas of programming and build practical projects.',
      ],
    },
    contact: {
      heading: 'Contact',
      subtitle:
        'The best way to reach me is by email or through GitHub. I use my university email for professional communication.',
      github: 'GitHub',
      githubNote: 'My public profile on GitHub.',
      email: 'Email',
      location: 'Location',
      locationValue: 'Almaty, Kazakhstan',
    },
    footer: {
      rights: 'All rights reserved.',
      privacyTitle: 'Privacy statement',
      privacy:
        'This website does not collect personal data, does not use cookies and does not contain registration or login forms. The only contact information published here is my public GitHub profile and my university email. No phone number, home address or other sensitive personal information is displayed.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      education: 'Образование',
      experience: 'Опыт',
      skills: 'Навыки',
      projects: 'Проекты',
      goals: 'Цели',
      contact: 'Контакты',
    },
    hero: {
      heading: 'Рустембек Елдос',
      role: 'Студент информационных систем | Начинающий фронтенд-разработчик',
      intro:
        'Студент второго курса КБТУ по специальности «Информационные системы». Создаю простые и полезные веб-интерфейсы и изучаю разные направления программирования — от фронтенд-разработки до аналитики данных и облачных технологий.',
      viewProjects: 'Мои проекты',
      contactMe: 'Связаться со мной',
      photoAlt: 'Заполнитель фотографии Рустембека Елдоса',
    },
    about: {
      heading: 'Обо мне',
      paragraphs: [
        'Я студент второго курса Казахстанско-Британского технического университета (КБТУ) по специальности «Информационные системы». Я только начинаю свой путь в разработке программного обеспечения и учусь чему-то новому каждый день.',
        'Больше всего меня интересует фронтенд- и веб-разработка, а также мне нравится изучать аналитику данных, облачные технологии и другие направления программирования, чтобы понять, где я могу вырасти больше всего.',
      ],
      interestsTitle: 'Профессиональные интересы',
      interests: [
        'Фронтенд- и веб-разработка',
        'Аналитика данных',
        'Облачные технологии',
        'Изучение разных направлений программирования',
      ],
    },
    education: {
      heading: 'Образование',
      degree: 'Бакалавриат по информационным системам (второй курс)',
      university: 'Казахстанско-Британский технический университет (КБТУ)',
      year: '2 курс',
      description:
        'Изучаю информационные системы: разработку программного обеспечения, базы данных, веб-технологии и их математические основы.',
      schoolTitle: 'Предыдущее образование',
      school: 'Гимназия № 1 имени Калтая Мухамеджанова, г. Кызылорда, Казахстан',
    },
    experience: {
      heading: 'Опыт',
      company: 'ТОО «TANSU»',
      position: 'Летний стажёр',
      duration: '1 месяц',
      description:
        'Помогал команде разработчиков в создании корпоративного веб-сайта с использованием Microsoft SharePoint и SPFx (SharePoint Framework).',
      techLabel: 'Технологии',
    },
    skills: {
      heading: 'Навыки',
      subtitle: 'Технологии и предметы, которые я сейчас изучаю и практикую.',
      groups: [
        {
          title: 'Программирование и веб-разработка',
          items: ['JavaScript', 'TypeScript', 'React', 'PHP', 'SQL'],
        },
        {
          title: 'Математические и аналитические основы',
          items: ['Математический анализ', 'Статистика и теория вероятностей', 'Линейная алгебра'],
        },
      ],
    },
    projects: {
      heading: 'Проекты',
      subtitle: 'Учебные проекты, которые я создал в процессе обучения.',
      techLabel: 'Технологии',
      githubButton: 'Смотреть на GitHub',
      githubPlaceholderNote: 'Временная ссылка-заполнитель — адрес репозитория будет добавлен позже.',
      list: [
        {
          title: 'Smart Campus — проверка занятости аудиторий',
          description:
            'Веб-приложение для проверки занятости аудиторий и проверки бронирований. Помогает пользователям находить свободные аудитории и понимать, почему бронирование может быть отклонено.',
          tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
        },
        {
          title: 'My Finance Tracker',
          description:
            'Приложение для учёта личных финансов: запись доходов и расходов. Данные транзакций сохраняются в Local Storage браузера.',
          tech: ['JavaScript', 'Local Storage'],
        },
      ],
    },
    goals: {
      heading: 'Цели на будущее',
      subtitle: 'К чему я стремлюсь.',
      items: [
        'Совершенствовать навыки программирования и разработки программного обеспечения.',
        'Развивать навыки фронтенд-разработки с React и TypeScript.',
        'Изучать аналитику данных и учиться работать с данными.',
        'Изучать облачные технологии и понимать облачную инфраструктуру.',
        'Изучать разные направления программирования и создавать практичные проекты.',
      ],
    },
    contact: {
      heading: 'Контакты',
      subtitle:
        'Лучший способ связаться со мной — электронная почта или GitHub. Для профессионального общения я использую университетскую почту.',
      github: 'GitHub',
      githubNote: 'Мой публичный профиль на GitHub.',
      email: 'Электронная почта',
      location: 'Локация',
      locationValue: 'Алматы, Казахстан',
    },
    footer: {
      rights: 'Все права защищены.',
      privacyTitle: 'Заявление о конфиденциальности',
      privacy:
        'Этот сайт не собирает персональные данные, не использует файлы cookie и не содержит форм регистрации или входа. Единственная контактная информация, опубликованная здесь, — мой публичный профиль GitHub и университетская электронная почта. Номер телефона, домашний адрес и другая личная информация не публикуются.',
    },
  },
  kk: {
    nav: {
      home: 'Басты бет',
      about: 'Мен туралы',
      education: 'Білім',
      experience: 'Тәжірибе',
      skills: 'Дағдылар',
      projects: 'Жобалар',
      goals: 'Мақсаттар',
      contact: 'Байланыс',
    },
    hero: {
      heading: 'Рүстембек Елдос',
      role: 'Ақпараттық жүйелер студенты | Бастаушы фронтенд-разработчик',
      intro:
        'ҚБТУ-дың «Ақпараттық жүйелер» мамандығының екінші курс студенті. Жай әрі пайдалы веб-интерфейстер жасаймын және фронтенд-разработкадан деректерді талдау мен бұлттық технологияларға дейін программалаудың түрлі бағыттарын зерттеп жүрмін.',
      viewProjects: 'Жобаларымды көру',
      contactMe: 'Менмен байланысу',
      photoAlt: 'Рүстембек Елдостың фото орнын толтырғыш',
    },
    about: {
      heading: 'Мен туралы',
      paragraphs: [
        'Мен Қазақстан-Британ техникалық университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығының екінші курс студентімін. Бағдарламалық қамтамасыз ету саласындағы жолымның басындамын және күн сайын жаңа нәрсе үйренемін.',
        'Мені фронтенд және веб-разработка қызықтырады, сонымен қатар қай салада көбірек дамуыма болатынын түсіну үшін деректерді талдауды, бұлттық технологияларды және программалаудың басқа да бағыттарын зерттеген ұнайды.',
      ],
      interestsTitle: 'Кәсіби қызығушылықтар',
      interests: [
        'Фронтенд және веб-разработка',
        'Деректерді талдау',
        'Бұлттық технологиялар',
        'Программалаудың түрлі бағыттарын зерттеу',
      ],
    },
    education: {
      heading: 'Білім',
      degree: 'Ақпараттық жүйелер бакалавриаты (екінші курс)',
      university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
      year: '2 курс',
      description:
        'Ақпараттық жүйелерді оқимын: бағдарламалық қамтамасыз етуді әзірлеу, деректер базасы, веб-технологиялар және олардың математикалық негіздері.',
      schoolTitle: 'Алдыңғы білім',
      school: 'Қалтай Мұхамеджанов атындағы № 1 гимназия, Қызылорда қ., Қазақстан',
    },
    experience: {
      heading: 'Тәжірибе',
      company: '«TANSU» ЖШС',
      position: 'Жазғы стажёр',
      duration: '1 ай',
      description:
        'Microsoft SharePoint және SPFx (SharePoint Framework) қолдана отырып, корпоративтік веб-сайт жасау жөніндегі командаға көмектестім.',
      techLabel: 'Технологиялар',
    },
    skills: {
      heading: 'Дағдылар',
      subtitle: 'Қазіргі уақытта оқып үйреніп жүрген технологиялар мен пәндерім.',
      groups: [
        {
          title: 'Программалау және веб-разработка',
          items: ['JavaScript', 'TypeScript', 'React', 'PHP', 'SQL'],
        },
        {
          title: 'Математикалық және аналитикалық негіздер',
          items: ['Математикалық талдау', 'Статистика және ықтималдық теориясы', 'Сызықтық алгебра'],
        },
      ],
    },
    projects: {
      heading: 'Жобалар',
      subtitle: 'Оқу барысында жасаған оқу жобаларым.',
      techLabel: 'Технологиялар',
      githubButton: 'GitHub-та көру',
      githubPlaceholderNote: 'Уақытша сілтеме — репозиторий сілтемесі кейін қосылады.',
      list: [
        {
          title: 'Smart Campus — аудитория бос уақытын тексеру',
          description:
            'Аудиториялардың бос екенін тексеру және брондауларды растауға арналған веб-қосымша. Пайдаланушыларға бос аудиторияларды табуға және брондау неге қабылданбауы мүмкін екенін түсінуге көмектеседі.',
          tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
        },
        {
          title: 'My Finance Tracker',
          description:
            'Жеке қаржыны есепке алуға арналған қосымша: табыс пен шығысты жазу. Транзакция деректері браузердің Local Storage-ында сақталады.',
          tech: ['JavaScript', 'Local Storage'],
        },
      ],
    },
    goals: {
      heading: 'Болашақ мақсаттар',
      subtitle: 'Неге ұмтылып жүрмін.',
      items: [
        'Программалау және бағдарламалық қамтамасыз етуді әзірлеу дағдыларымды жетілдіру.',
        'React және TypeScript арқылы фронтенд-разработка дағдыларымды дамыту.',
        'Деректерді талдауды зерттеу және деректермен жұмыс істеуді үйрену.',
        'Бұлттық технологияларды оқу және бұлттық инфрақұрылымды түсіну.',
        'Программалаудың түрлі бағыттарын зерттеп, практикалық жобалар жасау.',
      ],
    },
    contact: {
      heading: 'Байланыс',
      subtitle:
        'Менмен байланысудың ең жақсы жолы — электрондық пошта немесе GitHub. Кәсіби қарым-қатынас үшін университеттік поштамды қолданамын.',
      github: 'GitHub',
      githubNote: 'GitHub-тағы жария профилім.',
      email: 'Электрондық пошта',
      location: 'Орналасқан жері',
      locationValue: 'Алматы, Қазақстан',
    },
    footer: {
      rights: 'Барлық құқықтар қорғалған.',
      privacyTitle: 'Құпиялық туралы мәлімдеме',
      privacy:
        'Бұл сайт жеке деректерді жинамайды, cookie файлдарын қолданбайды және тіркелу немесе кіру формаларын қамтымайды. Мұнда жарияланған жалғыз байланыс ақпараты — менің жария GitHub профилім мен университеттік электрондық поштам. Телефон нөмірі, үймекен және басқа да құпия жеке ақпарат жарияланбайды.',
    },
  },
};
