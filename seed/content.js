// First content for an empty site. After seeding, edit everything from /admin.
const img = (file, alt, width, height) => ({ file, alt, width, height })
const web = (file, alt) => img(file, alt, 1812, 1067)
const rental = (file, alt) => img(file, alt, 1812, 996)
const phone = (file, alt) => img(file, alt, 567, 1212)

export const profile = {
  name: 'Morm Borenn',
  photo: img('portrait', 'Portrait of Morm Borenn in a dark suit and tie', 1024, 1536),
  headline_en: 'I build the software that runs your shop.',
  headline_km: 'ខ្ញុំបង្កើតប្រព័ន្ធ សម្រាប់អាជីវកម្មរបស់អ្នក',
  intro_en:
    'I’m Morm Borenn, a freelance full-stack developer in Battambang. I make management systems, mobile apps and websites, and I keep them working after launch.',
  intro_km:
    'ខ្ញុំឈ្មោះ ម៉ម បូរិន្ទ ជាអ្នកអភិវឌ្ឍន៍ហ្វូលស្តាកឯករាជ្យនៅបាត់ដំបង។ ខ្ញុំបង្កើតប្រព័ន្ធគ្រប់គ្រង កម្មវិធីទូរស័ព្ទ និងគេហទំព័រ ហើយថែទាំបន្ទាប់ពីដាក់ឱ្យប្រើ។',
  about_en:
    'I studied information technology at the National University of Battambang. Since then I have built apps for a microfinance company, a rental business and my own clients. Three of them still work with me regularly.\n\nI do the whole job myself: the screens, the API, the database and the server it runs on. Most days that means Vue, Flutter, Node.js and MongoDB, with Docker on a Linux server.\n\nI like to know why something works before I ship it. I would rather give you a simple system your staff can trust than features nobody asked for. We can talk in Khmer or English.',
  about_km:
    'ខ្ញុំបានរៀនបច្ចេកវិទ្យាព័ត៌មាននៅសាកលវិទ្យាល័យជាតិបាត់ដំបង។ ក្រោយមក ខ្ញុំបានបង្កើតកម្មវិធីសម្រាប់ក្រុមហ៊ុនមីក្រូហិរញ្ញវត្ថុ អាជីវកម្មជួលបន្ទប់ និងអតិថិជនផ្ទាល់ខ្លួន។ អតិថិជន ៣ នាក់នៅតែធ្វើការជាមួយខ្ញុំជាប្រចាំ។\n\nខ្ញុំធ្វើការងារទាំងមូលដោយខ្លួនឯង៖ អេក្រង់ប្រើប្រាស់ API មូលដ្ឋានទិន្នន័យ និងម៉ាស៊ីនមេ។ ខ្ញុំប្រើ Vue, Flutter, Node.js, MongoDB និង Docker។\n\nខ្ញុំចូលចិត្តប្រព័ន្ធសាមញ្ញដែលបុគ្គលិករបស់អ្នកអាចទុកចិត្តបាន ជាជាងមុខងារដែលគ្មានអ្នកសុំ។ យើងអាចនិយាយគ្នាជាភាសាខ្មែរ ឬអង់គ្លេស។',
  location_en: 'Battambang, Cambodia',
  location_km: 'បាត់ដំបង កម្ពុជា',
  email: 'borennmorm@gmail.com',
  phone: '+855 96 822 5617',
  telegram: 'benn369',
  history: [
    { years: '2026 to now', place: 'Independent', role_en: 'Freelance full-stack developer', role_km: 'អ្នកអភិវឌ្ឍន៍ហ្វូលស្តាកឯករាជ្យ' },
    { years: '2025', place: 'Ambel Cash Loan', role_en: 'Mobile developer', role_km: 'អ្នកអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ' },
    { years: '2024 to 2025', place: 'National University of Battambang', role_en: 'Mobile developer intern', role_km: 'អ្នកហាត់ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ' },
    { years: '2021 to 2025', place: 'National University of Battambang', role_en: 'Bachelor of Information Technology', role_km: 'បរិញ្ញាបត្រ បច្ចេកវិទ្យាព័ត៌មាន' },
  ],
}

export const services = [
  {
    title_en: 'Shop and rental systems',
    title_km: 'ប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម',
    summary_en: 'Stock, tenants, invoices and payments in one place. Can connect to Bakong and send alerts to Telegram.',
    summary_km: 'ស្តុក អ្នកជួល វិក្កយបត្រ និងការទូទាត់ នៅកន្លែងតែមួយ។ អាចភ្ជាប់បាគង និងផ្ញើដំណឹងទៅតេឡេក្រាម។',
    color: 'blue',
    published: true,
  },
  {
    title_en: 'Mobile apps',
    title_km: 'កម្មវិធីទូរស័ព្ទ',
    summary_en: 'One app for Android and iPhone, for your staff or your customers.',
    summary_km: 'កម្មវិធីតែមួយសម្រាប់ Android និង iPhone សម្រាប់បុគ្គលិក ឬអតិថិជន។',
    color: 'yellow',
    published: true,
  },
  {
    title_en: 'Websites',
    title_km: 'គេហទំព័រ',
    summary_en: 'A fast site in Khmer and English that looks right on a phone.',
    summary_km: 'គេហទំព័រលឿន ជាភាសាខ្មែរ និងអង់គ្លេស មើលស្អាតលើទូរស័ព្ទ។',
    color: 'red',
    published: true,
  },
  {
    title_en: 'Care after launch',
    title_km: 'ថែទាំប្រព័ន្ធ',
    summary_en: 'Hosting, backups, fixes and updates, so you never have to think about the server.',
    summary_km: 'បង្ហោះ បម្រុងទុកទិន្នន័យ ជួសជុល និងធ្វើបច្ចុប្បន្នភាព។ អ្នកមិនបាច់បារម្ភពីម៉ាស៊ីនមេ។',
    color: 'white',
    published: true,
  },
  {
    title_en: 'Digital wedding invitations',
    title_km: 'ធៀបការឌីជីថល',
    summary_en: 'A link your guests can open, with the programme, a map and wishes.',
    summary_km: 'តំណភ្ជាប់សម្រាប់ភ្ញៀវ មានកម្មវិធី ផែនទី និងសារជូនពរ។',
    color: 'green',
    published: false,
  },
]

export const works = [
  {
    title_en: 'Room rental management',
    title_km: 'គ្រប់គ្រងការជួលបន្ទប់',
    client: 'A rental business in Battambang',
    year: '2025',
    summary_en:
      'Web and mobile apps for tenants, reservations, payments and invoices. Tenants pay through Bakong and the owner gets a Telegram message. It was our university thesis, built by a team of three in three months.',
    summary_km:
      'កម្មវិធីគេហទំព័រ និងទូរស័ព្ទ សម្រាប់អ្នកជួល ការកក់ ការទូទាត់ និងវិក្កយបត្រ។ អ្នកជួលបង់តាមបាគង ហើយម្ចាស់ទទួលដំណឹងតាមតេឡេក្រាម។ នេះជានិក្ខេបបទរបស់យើង ដែលធ្វើដោយក្រុម ៣ នាក់ ក្នុងរយៈពេល ៣ ខែ។',
    result_en: 'Daily rental work moved off paper, including payment tracking.',
    result_km: 'ការងារជួលប្រចាំថ្ងៃលែងប្រើក្រដាស រួមទាំងការតាមដានការបង់ប្រាក់។',
    stack: ['Vue', 'Flutter', 'Tailwind CSS', 'Firebase'],
    images: [rental('rental-2', 'Owner’s dashboard with totals for tenants, rooms and income'), rental('rental-1', 'Login page with a photo of the rental house')],
    published: true,
  },
  {
    title_en: 'Staff attendance app',
    title_km: 'កម្មវិធីវត្តមានបុគ្គលិក',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'Staff check in and out, ask for leave and claim expenses from their phone. Managers get a notification and approve in the app. Built in one month.',
    summary_km:
      'បុគ្គលិកចុះវត្តមានចូល និងចេញ សុំច្បាប់ និងស្នើចំណាយតាមទូរស័ព្ទ។ អ្នកគ្រប់គ្រងទទួលដំណឹង និងអនុម័តក្នុងកម្មវិធី។ ធ្វើរួចក្នុងរយៈពេល ១ ខែ។',
    result_en: 'Fewer manual attendance mistakes, and a clear record for everyone.',
    result_km: 'កំហុសកត់វត្តមានដោយដៃថយចុះ ហើយមានកំណត់ត្រាច្បាស់លាស់។',
    stack: ['Flutter', 'Node.js', 'MongoDB', 'Firebase'],
    images: [phone('attendance-1', 'Check-out button with today’s time'), img('attendance-2', 'Attendance history by day', 561, 1212), phone('attendance-3', 'Leave request form')],
    published: true,
  },
  {
    title_en: 'Job centre and candidates',
    title_km: 'មជ្ឈមណ្ឌលការងារ និងបេក្ខជន',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'A public site where people find and apply for jobs, and an admin side where the company posts openings and follows each candidate. Built by a team of two.',
    summary_km:
      'គេហទំព័រសម្រាប់ស្វែងរក និងដាក់ពាក្យការងារ ព្រមទាំងផ្នែកគ្រប់គ្រងសម្រាប់ក្រុមហ៊ុនបង្ហោះការងារ និងតាមដានបេក្ខជន។ ធ្វើដោយក្រុម ២ នាក់។',
    result_en: 'A simpler way to hire, and clearer job posts for candidates.',
    result_km: 'ការជ្រើសរើសបុគ្គលិកកាន់តែងាយ ហើយព័ត៌មានការងារកាន់តែច្បាស់។',
    stack: ['Vue', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    images: [web('job-1', 'Home page of the job site in Khmer'), web('job-2', 'Job search page with open positions'), web('job-3', 'Admin page for managing candidates')],
    published: true,
  },
  {
    title_en: 'Loan audit app',
    title_km: 'កម្មវិធីសវនកម្មឥណទាន',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'Auditors check loan records against what they find in the field, on a phone or a computer. I built the Flutter app and the Node.js API behind it in 25 days. Client data is not shown here.',
    summary_km:
      'សវនករផ្ទៀងផ្ទាត់កំណត់ត្រាឥណទានតាមទូរស័ព្ទ ឬកុំព្យូទ័រ។ ខ្ញុំបានបង្កើតកម្មវិធី Flutter និង API ដោយ Node.js ក្នុងរយៈពេល ២៥ ថ្ងៃ។ ទិន្នន័យអតិថិជនមិនត្រូវបានបង្ហាញនៅទីនេះទេ។',
    result_en: 'Clearer audit records and less paperwork.',
    result_km: 'កំណត់ត្រាសវនកម្មច្បាស់ជាងមុន និងក្រដាសស្នាមតិចជាងមុន។',
    stack: ['Flutter', 'Node.js', 'MongoDB'],
    images: [img('audit-1', 'Login screen in dark mode', 486, 1007), phone('audit-2', 'Settings screen with theme and language')],
    published: true,
  },
  {
    title_en: 'School textbook library',
    title_km: 'បណ្ណាល័យសៀវភៅសិក្សាគោល',
    client: 'Personal project',
    year: '',
    summary_en: 'Students pick a grade from 1 to 12 and open the textbooks as PDF files, on a computer or a phone.',
    summary_km: 'សិស្សជ្រើសរើសថ្នាក់ទី ១ ដល់ ១២ ហើយបើកសៀវភៅសិក្សាជា PDF តាមកុំព្យូទ័រ ឬទូរស័ព្ទ។',
    stack: [],
    images: [web('library-1', 'Grade 1 textbooks'), web('library-2', 'Home page with a button for each grade')],
    published: true,
  },
]
