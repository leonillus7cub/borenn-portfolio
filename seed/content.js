// First content for an empty site. After seeding, edit everything from /admin.
const img = (file, alt, width, height) => ({ file, alt, width, height })
const web = (file, alt) => img(file, alt, 1812, 1067)
const rental = (file, alt) => img(file, alt, 1812, 996)
const phone = (file, alt) => img(file, alt, 567, 1212)

export const profile = {
  name: 'Morm Borenn',
  name_km: 'ម៉ម បូរិន្ទ',
  photo: img('portrait', 'Morm Borenn in a navy hoodie with arms crossed', 1122, 1372),
  headline_en: 'I build software for small businesses.',
  headline_km: 'ខ្ញុំធ្វើប្រព័ន្ធសម្រាប់អាជីវកម្មខ្នាតតូច',
  intro_en:
    'Hi, I’m Morm Borenn, a freelance full-stack developer in Battambang. I make management systems and websites. Once yours is live, I stay and look after it.',
  intro_km:
    'សួស្តី ខ្ញុំឈ្មោះ ម៉ម បូរិន្ទ ជាអ្នកអភិវឌ្ឍន៍ហ្វូលស្តាកឯករាជ្យនៅបាត់ដំបង។ ខ្ញុំធ្វើប្រព័ន្ធគ្រប់គ្រង និងគេហទំព័រ។ ពេលដាក់ឱ្យប្រើហើយ ខ្ញុំនៅតែជួយថែទាំបន្ត។',
  about_en:
    'I studied IT at the National University of Battambang and finished in 2025. I’ve built software for a microfinance company and a room rental business, plus some clients of my own. Three clients still work with me regularly.\n\nI can do the whole job myself, from the screens and the API to the database and the server. I mostly use Vue, Node.js and MongoDB, and I run it all with Docker on Linux.\n\nI don’t like handing over code I don’t understand, so I find out why it works first. I also keep systems simple, so your staff can rely on them. If you don’t need a feature, I won’t add it. You can talk to me in Khmer or English.',
  about_km:
    'ខ្ញុំរៀនព័ត៌មានវិទ្យានៅសាកលវិទ្យាល័យជាតិបាត់ដំបង ហើយបញ្ចប់នៅឆ្នាំ ២០២៥។ ខ្ញុំធ្លាប់ធ្វើកម្មវិធីឱ្យក្រុមហ៊ុនមីក្រូហិរញ្ញវត្ថុ អាជីវកម្មជួលបន្ទប់ និងអតិថិជនផ្ទាល់ខ្លួន។ អតិថិជន ៣ នាក់នៅតែធ្វើការជាមួយខ្ញុំជាប្រចាំ។\n\nខ្ញុំអាចធ្វើការងារទាំងអស់ដោយខ្លួនឯង ចាប់ពីអេក្រង់ប្រើប្រាស់ និង API រហូតដល់មូលដ្ឋានទិន្នន័យ និងម៉ាស៊ីនមេ។ ភាគច្រើនខ្ញុំប្រើ Vue, Node.js និង MongoDB ហើយដំណើរការដោយ Docker លើ Linux។\n\nខ្ញុំមិនចូលចិត្តប្រគល់កូដដែលខ្ញុំមិនយល់ទេ ដូច្នេះខ្ញុំរកឱ្យយល់សិន។ ខ្ញុំធ្វើប្រព័ន្ធឱ្យសាមញ្ញ ដើម្បីឱ្យបុគ្គលិករបស់អ្នកទុកចិត្តបាន។ មុខងារណាដែលអ្នកមិនត្រូវការ ខ្ញុំមិនថែមទេ។ អ្នកអាចនិយាយជាមួយខ្ញុំជាភាសាខ្មែរ ឬអង់គ្លេស។',
  location_en: 'Battambang, Cambodia',
  location_km: 'បាត់ដំបង កម្ពុជា',
  email: 'borennmorm@gmail.com',
  phone: '+855 96 822 5617',
  telegram: 'benn369',
  links: ['https://www.facebook.com/mormborenn'],
  history: [
    { years: 'May 2026 to now', place: 'Independent', role_en: 'Freelance full-stack developer', role_km: 'អ្នកអភិវឌ្ឍន៍ហ្វូលស្តាកឯករាជ្យ' },
    { years: 'Nov 2025 to Apr 2026', place: 'KYN Co., Ltd.', role_en: 'IT support', role_km: 'ផ្នែកជំនួយព័ត៌មានវិទ្យា' },
    { years: 'Feb to Aug 2025', place: 'Ambel Cash Loan', role_en: 'Junior frontend developer', role_km: 'អ្នកអភិវឌ្ឍន៍ Frontend កម្រិតដំបូង' },
    { years: '2024 to 2025', place: 'National University of Battambang', role_en: 'Mobile developer intern', role_km: 'អ្នកហាត់ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ' },
    { years: 'Jun 2023 to 2024', place: 'Chenda Printing Shop', role_en: 'Designer and customer service', role_km: 'អ្នករចនា និងសេវាអតិថិជន' },
    { years: '2021 to 2025', place: 'National University of Battambang', role_en: 'Bachelor of Information Technology', role_km: 'បរិញ្ញាបត្រ បច្ចេកវិទ្យាព័ត៌មាន' },
  ],
}

export const services = [
  {
    title_en: 'Shop and web systems',
    title_km: 'ប្រព័ន្ធគ្រប់គ្រងហាង និងប្រព័ន្ធវេប',
    summary_en: 'Tell me what wastes your time every day, like counting stock by hand or chasing late payments. I’ll build a complete system that fixes it and keeps your stock, tenants, invoices and payments in one place. I can connect it to Bakong and have it message you on Telegram.',
    summary_km: 'ប្រាប់ខ្ញុំពីបញ្ហាដែលអ្នកជួបរាល់ថ្ងៃ ដូចជារាប់ស្តុកដោយដៃ ឬតាមទារប្រាក់ដែលបង់យឺត។ ខ្ញុំនឹងធ្វើប្រព័ន្ធពេញលេញដើម្បីដោះស្រាយវា ហើយទុកស្តុក អ្នកជួល វិក្កយបត្រ និងការបង់ប្រាក់នៅកន្លែងតែមួយ។ ខ្ញុំអាចភ្ជាប់វាជាមួយបាគង និងឱ្យវាផ្ញើសារទៅតេឡេក្រាមរបស់អ្នក។',
    color: 'blue',
    published: true,
  },
  {
    title_en: 'Mobile apps',
    title_km: 'កម្មវិធីទូរស័ព្ទ',
    summary_en: 'One app that works on Android and iPhone. It can be for your staff or your customers.',
    summary_km: 'កម្មវិធីតែមួយ ប្រើបានទាំង Android និង iPhone។ អាចធ្វើសម្រាប់បុគ្គលិក ឬអតិថិជនរបស់អ្នក។',
    color: 'yellow',
    published: false,
  },
  {
    title_en: 'Websites',
    title_km: 'គេហទំព័រ',
    summary_en: 'Do customers ask you the same things every day, like the price or where your shop is? I’ll make a fast website in Khmer and English that answers them for you. I check that it looks right on a phone too.',
    summary_km: 'តើអតិថិជនសួរអ្នករឿងដដែលរាល់ថ្ងៃ ដូចជាតម្លៃ ឬទីតាំងហាងមែនទេ? ខ្ញុំនឹងធ្វើគេហទំព័រលឿន មានទាំងភាសាខ្មែរ និងអង់គ្លេស ដើម្បីឆ្លើយជំនួសអ្នក។ ខ្ញុំពិនិត្យឱ្យវាមើលស្អាតលើទូរស័ព្ទដែរ។',
    color: 'red',
    published: true,
  },
  {
    title_en: 'Hosting and support',
    title_km: 'បង្ហោះ និងថែទាំ',
    summary_en: 'If your system stops working on a busy day, message me and I’ll fix it. I also host it, back up your data and keep it updated, so you don’t have to touch the server.',
    summary_km: 'បើប្រព័ន្ធរបស់អ្នកឈប់ដំណើរការនៅថ្ងៃរវល់ សូមផ្ញើសារមកខ្ញុំ ខ្ញុំនឹងជួសជុលឱ្យ។ ខ្ញុំក៏បង្ហោះប្រព័ន្ធ បម្រុងទុកទិន្នន័យ និងធ្វើបច្ចុប្បន្នភាពឱ្យដែរ ដូច្នេះអ្នកមិនបាច់ប៉ះម៉ាស៊ីនមេទេ។',
    color: 'white',
    published: true,
  },
  {
    title_en: 'Digital wedding invitations',
    title_km: 'ធៀបការឌីជីថល',
    summary_en: 'You send your guests a link. It has the programme, a map and wishes.',
    summary_km: 'អ្នកផ្ញើតំណភ្ជាប់ទៅភ្ញៀវ។ នៅក្នុងនោះមានកម្មវិធី ផែនទី និងសារជូនពរ។',
    color: 'green',
    published: false,
  },
]

export const works = [
  {
    title_en: 'Lumen Studio',
    title_km: 'Lumen Studio',
    client: 'Personal project',
    year: '2026',
    summary_en:
      'A free design editor that runs in the browser, for posts, posters, slides and ID cards. Pick one of 35 templates, change the text and pictures, then download it as PNG, JPG, PDF or a short MP4 video.\n\nIt can also remove a photo’s background or make a small photo bigger. Both run on your own device, so the photo isn’t uploaded.',
    summary_km:
      'កម្មវិធីរចនាឥតគិតថ្លៃ ប្រើក្នុងកម្មវិធីរុករក សម្រាប់ធ្វើផុស ផ្ទាំងរូបភាព ស្លាយ និងកាតបុគ្គលិក។ ជ្រើសរើសគំរូមួយក្នុងចំណោម ៣៥ ប្តូរអក្សរ និងរូបភាព រួចទាញយកជា PNG, JPG, PDF ឬវីដេអូ MP4 ខ្លី។\n\nវាក៏អាចលុបផ្ទៃខាងក្រោយរូបថត ឬពង្រីករូបថតតូចឱ្យធំបានដែរ។ ការងារទាំងពីរនេះធ្វើនៅលើឧបករណ៍របស់អ្នកផ្ទាល់ ដូច្នេះរូបថតមិនត្រូវបានផ្ញើចេញទេ។',
    result_en: 'It’s online and free. You can start designing without an account.',
    result_km: 'មានលើអ៊ីនធឺណិត និងឥតគិតថ្លៃ។ អ្នកអាចចាប់ផ្តើមរចនាដោយមិនបាច់បង្កើតគណនី។',
    link: 'https://lumen-studio-gamma-weld.vercel.app',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Konva'],
    cover: img('lumen-cover', 'Lumen Studio editor with a weekend sale design', 1600, 900),
    images: [img('lumen-1', 'Editor with templates on the left and a weekend sale design', 2000, 1125), img('lumen-2', 'Home page with design sizes and templates', 2000, 1125)],
    published: true,
  },
  {
    title_en: 'PhraseDock',
    title_km: 'PhraseDock',
    client: 'Personal project',
    year: '2026',
    summary_en:
      'If you answer customers all day, you type the same replies again and again. PhraseDock keeps those replies in a small panel beside Telegram, WhatsApp or your browser. Click one and it goes into the chat.\n\nYou can save text and pictures, sort them into groups and use the F1 to F10 keys. Your replies stay on your own computer.',
    summary_km:
      'បើអ្នកឆ្លើយអតិថិជនពេញមួយថ្ងៃ អ្នកត្រូវវាយចម្លើយដដែលៗ។ PhraseDock រក្សាទុកចម្លើយទាំងនោះក្នុងផ្ទាំងតូចមួយ នៅក្បែរ Telegram, WhatsApp ឬកម្មវិធីរុករក។ ចុចលើចម្លើយមួយ វានឹងចូលទៅក្នុងការសន្ទនា។\n\nអ្នកអាចរក្សាទុកអក្សរ និងរូបភាព រៀបជាក្រុម និងប្រើគ្រាប់ចុច F1 ដល់ F10។ ចម្លើយរបស់អ្នកនៅលើកុំព្យូទ័ររបស់អ្នកផ្ទាល់។',
    result_en: 'Free and open source, for Windows 10 and 11.',
    result_km: 'ឥតគិតថ្លៃ និងបើកកូដជាសាធារណៈ សម្រាប់ Windows 10 និង 11។',
    link: 'https://phrasedock.vercel.app',
    stack: ['Electron', 'Vue', 'Vite', 'Tailwind CSS'],
    cover: img('phrase-cover', 'PhraseDock panel with saved replies in front of its settings', 1600, 900),
    images: [img('phrase-1', 'PhraseDock website with the reply panel', 2000, 1250), img('phrase-2', 'Settings for language, theme and sending', 1640, 1520)],
    published: true,
  },
  {
    title_en: 'Game for Team AI Agent',
    title_km: 'ហ្គេមសម្រាប់ក្រុម AI Agent',
    client: 'Personal project',
    year: '2026',
    summary_en:
      'A pixel office where the staff are real AI agents and you are the owner. Tell Sokha, the project manager, what you want. Sokha writes a plan for Maly the designer, Dara the developer and Vanna the tester. Nobody starts until you approve it, and finished work comes back to you for a check.\n\nWhen there’s no work, they walk to the cafe or the garden. The salaries and company money are pretend.\n\nI’m still building this one, so some parts will change.',
    summary_km:
      'ការិយាល័យបែបភីកសែល ដែលបុគ្គលិកជា AI agent ពិតៗ ហើយអ្នកជាម្ចាស់ក្រុមហ៊ុន។ ប្រាប់ Sokha ជាអ្នកគ្រប់គ្រងគម្រោង នូវអ្វីដែលអ្នកចង់បាន។ Sokha សរសេរផែនការឱ្យ Maly ជាអ្នករចនា Dara ជាអ្នកសរសេរកូដ និង Vanna ជាអ្នកសាកល្បង។ គ្មាននរណាចាប់ផ្តើមទេ រហូតដល់អ្នកយល់ព្រម ហើយការងារដែលធ្វើរួចត្រូវត្រឡប់មកឱ្យអ្នកពិនិត្យ។\n\nពេលគ្មានការងារ ពួកគេដើរទៅហាងកាហ្វេ ឬសួនច្បារ។ ប្រាក់ខែ និងលុយក្រុមហ៊ុនក្នុងហ្គេមមិនមែនជាលុយពិតទេ។\n\nខ្ញុំកំពុងធ្វើវានៅឡើយ ដូច្នេះផ្នែកខ្លះនឹងផ្លាស់ប្តូរ។',
    result_en: 'For the first test, the AI team planned, designed and built a small calculator.',
    result_km: 'ក្នុងការសាកល្បងលើកដំបូង ក្រុម AI បានធ្វើផែនការ រចនា និងបង្កើតម៉ាស៊ីនគិតលេខតូចមួយ។',
    stack: ['JavaScript', 'Node.js', 'SQLite', 'Claude Code', 'Ollama'],
    cover: img('game-cover', 'Pixel office with four AI agents at their desks', 1600, 900),
    images: [img('game-1', 'Main office with the team at their desks and a chat with Sokha', 2000, 1125), img('game-2', 'Sokha and Vanna taking a break in the garden', 1900, 1080), img('game-3', 'Staff page with each agent’s job and skills', 1360, 820)],
    wip: true,
    published: true,
  },
  {
    title_en: 'Room rental management',
    title_km: 'គ្រប់គ្រងការជួលបន្ទប់',
    client: 'A rental business in Battambang',
    year: '2025',
    summary_en:
      'This was our university thesis. Three of us built it in three months, for web and mobile. It handles tenants, reservations, payments and invoices. Tenants pay with Bakong and the owner gets a message on Telegram.',
    summary_km:
      'នេះជានិក្ខេបបទរបស់យើងនៅសាកលវិទ្យាល័យ។ យើង ៣ នាក់ធ្វើវាក្នុងរយៈពេល ៣ ខែ ទាំងលើគេហទំព័រ និងទូរស័ព្ទ។ វាគ្រប់គ្រងអ្នកជួល ការកក់ ការបង់ប្រាក់ និងវិក្កយបត្រ។ អ្នកជួលបង់តាមបាគង ហើយម្ចាស់ទទួលសារតាមតេឡេក្រាម។',
    result_en: 'The daily rental work isn’t done on paper anymore, and payments are tracked in the system too.',
    result_km: 'ការងារជួលប្រចាំថ្ងៃលែងប្រើក្រដាសហើយ ការបង់ប្រាក់ក៏តាមដានក្នុងប្រព័ន្ធដែរ។',
    stack: ['Vue', 'Flutter', 'Tailwind CSS', 'Firebase'],
    cover: img('rental-cover', 'Room rental dashboard in front of the green and blue house', 1280, 720),
    images: [rental('rental-2', 'Owner’s dashboard with totals for tenants, rooms and income'), rental('rental-1', 'Login page with a photo of the rental house')],
    published: true,
  },
  {
    title_en: 'Staff attendance app',
    title_km: 'កម្មវិធីវត្តមានបុគ្គលិក',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'Staff use their phone to check in and out, ask for leave and claim expenses. The manager gets a notification and approves it in the app. It took one month to build.',
    summary_km:
      'បុគ្គលិកប្រើទូរស័ព្ទដើម្បីចុះវត្តមានចូលនិងចេញ សុំច្បាប់ និងស្នើចំណាយ។ អ្នកគ្រប់គ្រងទទួលដំណឹង ហើយអនុម័តក្នុងកម្មវិធី។ ធ្វើរួចក្នុងរយៈពេល ១ ខែ។',
    result_en: 'Fewer mistakes than writing attendance by hand. Each day’s check-in and check-out is saved in the app.',
    result_km: 'មានកំហុសតិចជាងការកត់វត្តមានដោយដៃ។ ម៉ោងចូលនិងចេញរាល់ថ្ងៃត្រូវបានរក្សាទុកក្នុងកម្មវិធី។',
    stack: ['Flutter', 'Node.js', 'MongoDB', 'Firebase'],
    cover: img('attendance-cover', 'Three phones showing check-out, attendance history and a leave form', 1280, 720),
    images: [phone('attendance-1', 'Check-out button with today’s time'), img('attendance-2', 'Attendance history by day', 561, 1212), phone('attendance-3', 'Leave request form')],
    published: true,
  },
  {
    title_en: 'Job centre and candidates',
    title_km: 'មជ្ឈមណ្ឌលការងារ និងបេក្ខជន',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'People look for jobs on the site and apply there. The company has its own admin side to post openings and follow each candidate. Two of us built it.',
    summary_km:
      'អ្នករកការងារអាចស្វែងរក និងដាក់ពាក្យនៅលើគេហទំព័រនេះ។ ក្រុមហ៊ុនមានផ្នែកគ្រប់គ្រងផ្ទាល់ខ្លួន សម្រាប់បង្ហោះការងារ និងតាមដានបេក្ខជនម្នាក់ៗ។ យើងធ្វើវា ២ នាក់។',
    result_en: 'Hiring is simpler for the company, and the job posts are easier to understand.',
    result_km: 'ក្រុមហ៊ុនជ្រើសរើសបុគ្គលិកងាយជាងមុន ហើយព័ត៌មានការងារក៏ងាយយល់ដែរ។',
    stack: ['Vue', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    cover: img('job-cover', 'Job search page with open positions', 1280, 720),
    images: [web('job-1', 'Home page of the job site in Khmer'), web('job-2', 'Job search page with open positions'), web('job-3', 'Admin page for managing candidates')],
    published: true,
  },
  {
    title_en: 'Loan audit app',
    title_km: 'កម្មវិធីសវនកម្មឥណទាន',
    client: 'Ambel Cash Loan',
    year: '2025',
    summary_en:
      'Auditors go out to the field and compare what they find with the loan records. It works on a phone or a computer. I built the Flutter app and the Node.js API in 25 days. I left client data out of these screenshots.',
    summary_km:
      'សវនករចុះដល់ទីកន្លែង ហើយផ្ទៀងផ្ទាត់អ្វីដែលឃើញជាមួយកំណត់ត្រាឥណទាន។ ប្រើបានលើទូរស័ព្ទ ឬកុំព្យូទ័រ។ ខ្ញុំធ្វើកម្មវិធី Flutter និង API ដោយ Node.js ក្នុងរយៈពេល ២៥ ថ្ងៃ។ ខ្ញុំមិនបង្ហាញទិន្នន័យអតិថិជននៅក្នុងរូបទាំងនេះទេ។',
    result_en: 'Audit records are clearer now, with less paperwork.',
    result_km: 'កំណត់ត្រាសវនកម្មច្បាស់ជាងមុន ហើយក្រដាសស្នាមក៏តិចជាងមុន។',
    stack: ['Flutter', 'Node.js', 'MongoDB'],
    cover: img('audit-cover', 'Loan audit login on a phone', 1280, 720),
    images: [img('audit-1', 'Login screen in dark mode', 486, 1007), phone('audit-2', 'Settings screen with theme and language')],
    published: true,
  },
  {
    title_en: 'School textbook library',
    title_km: 'បណ្ណាល័យសៀវភៅសិក្សាគោល',
    client: 'Personal project',
    year: '',
    summary_en: 'Students pick their grade, from 1 to 12, and open the textbooks as PDFs. It works on a computer or a phone.',
    summary_km: 'សិស្សជ្រើសរើសថ្នាក់របស់ខ្លួន ពីទី ១ ដល់ ១២ ហើយបើកសៀវភៅជា PDF។ ប្រើបានលើកុំព្យូទ័រ ឬទូរស័ព្ទ។',
    stack: [],
    cover: img('library-cover', 'Grade buttons and three textbook covers', 1280, 720),
    images: [web('library-1', 'Grade 1 textbooks'), web('library-2', 'Home page with a button for each grade')],
    published: true,
  },
]
