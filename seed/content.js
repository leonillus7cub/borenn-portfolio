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
    images: [web('library-1', 'Grade 1 textbooks'), web('library-2', 'Home page with a button for each grade')],
    published: true,
  },
]
