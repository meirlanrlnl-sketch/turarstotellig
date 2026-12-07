# Turar Zhanatayev — Digital Storytelling

Жанатаев Тұрардың 15 апталық академиялық е-портфолиосы. Cinematic Editorial Portfolio — Premium Dark Design.

Live website (Vercel): https://turar-portfolio.vercel.app

GitHub Pages mirror: https://meirlanrlnl-sketch.github.io/turarstotellig/

GitHub repository: https://github.com/meirlanrlnl-sketch/turarstotellig

## Ашу

VS Code-та осы `turarstotellig` папкасын ашып, Live Server кеңейтімімен `index.html` файлын іске қосыңыз. Немесе осы папкадағы терминалда:

```sh
python3 -m http.server 5500
```

Браузерде `http://localhost:5500` ашыңыз. Құрастыру, npm, серверлік код, API кілті қажет емес. HTML файлын тікелей ашсаңыз да негізгі сайт жұмыс істейді, бірақ жоқ файлдарды алдын ала тексеру үшін HTTP сервер керек.

## Мазмұнды өзгерту

Барлық ақпарат `js/data.js` ішінде. Файл қосылмаған апталардағы тақырыптар — толтырылатын үлгі. Файл қосылған апталар нақты құжат мазмұнына қарай жаңартылған. Сайттағы аяқталған апталар саны нақты `completed` мәртебесіне қарай есептеледі. Мысал тақырыптарды өз пәніңіздің бағдарламасымен алмастырыңыз.

1. `assets/documents/week-01/` папкасына бірінші аптаның файлдарын салыңыз. Қалған апталар үшін `week-02` ... `week-15` папкаларын қолданыңыз.
2. `js/data.js` файлынан `"week": 1` жолы бар объектіні табыңыз.
3. `title`, `description`, `category`, `date`, `objectives`, `assignment`, `work`, `reflection`, `tools`, `skills` өрістеріне өз мәліметіңізді жазыңыз. Жеке тәжірибе мен рефлексия мәтіндері әдейі толтырылмаған.
4. `status`: `placeholder` — үлгі; `in-progress` — жұмыс үстінде; `completed` — шынымен аяқталған жұмыс. Тек өз жұмысыңыз дайын болғанда аяқталған деп белгілеңіз.
5. Файлдарды төмендегі үлгімен қосыңыз. Ешбір апта үшін HTML өзгерту қажет емес.

```js
"files": [
  {"title": "My assignment", "type": "pdf", "src": "assets/documents/week-01/assignment.pdf"},
  {"title": "Word document", "type": "docx", "src": "assets/documents/week-01/assignment.docx"},
  {"title": "Presentation", "type": "pptx", "src": "assets/documents/week-01/slides.pptx", "preview": "assets/documents/week-01/slides.pdf"}
],
"videos": [
  {"title": "My digital story", "src": "assets/videos/story.mp4"},
  {"title": "YouTube story", "youtube": "YOUR_VIDEO_ID"}
],
"images": [
  {"src": "assets/images/scene-1.jpg", "alt": "Opening scene storyboard"},
  {"src": "assets/images/scene-2.jpg", "alt": "The turning point"}
],
"audio": [{"title": "My narration", "src": "assets/audio/narration.mp3"}],
"externalLinks": [{"title": "Interactive story", "url": "https://example.com"}]
```

YouTube үшін толық сілтемені емес, 11 таңбалы видео ID енгізіңіз: `https://www.youtube.com/watch?v=abcdefghijk` → `abcdefghijk`. Word және PowerPoint жүктеледі; оларды браузерде қарау үшін PDF көшірмесін жасап, `preview` өрісіне қосыңыз. Медианың атаулары мен жолдары нақты файлмен сәйкес келуі керек, бас және кіші әріптерді сақтаңыз. Сайтқа файлдар автоматты жүктелмейді: редакциядан кейін оларды GitHub репозиторийге де қосыңыз.

Құжаттарды HTML ішіне ендірмеңіз. Мәтін өрістеріне жай мәтін жазыңыз, массивтерді `[]` түрінде сақтаңыз. Тырнақша мен үтірді тексеріңіз. Бос мазмұн бөлімдері автоматты жасырылады. Суретті басқанда толық экрандағы қарау терезесі ашылады; Escape арқылы жабылады.

## Профиль, финалдық жоба, рефлексия

`data.js` басындағы `profile` бөлімінде есім, университет, мамандық, академиялық жыл және дағдылар бар. `photo` өрісіне `assets/images/profile.jpg` сияқты өз суретіңіздің жолын қосыңыз. Сурет жоқ болса монограмма көрсетіледі. Үлгіден алынған факультет пен мамандықты өз деректеріңізбен тексеріңіз.

`finalProject` бөліміндегі өрістер:

- `title`, `description`, `targetLearners`, `cefrLevel`, `targetLanguage`, `platform`, `responsibilities`, `script`, `reflection` — мәтін.
- `objectives` — мәтіндер массиві.
- `files`, `videos`, `externalLinks` — жоғарыдағыдай ресурстар массивтері.
- `storyboard` — `images` үлгісіндегі суреттер массиві.

Материал қосылғанда Watch / Documentation / Storyboard батырмалары іске қосылып, тиісті бөлімге апарады. `reflections` массивіндегі әр тақырыптың `text` өрісіне өз ойыңызды жазыңыз. Есім, портрет пен мәтіндерді өзгерткеннен кейін HTML ішіндегі SEO метадеректері де қажет болса жаңартылады.

## Беттер

- `index.html` — кіріспе және портфолиоға кіру.
- `portfolio.html` — іздеу, санаттар, grid/timeline, 15 апта.
- `week.html?week=01` ... `week.html?week=15` — жеке апталар.
- `about.html` — профиль.
- `final-project.html` — финалдық жоба.
- `reflection.html` — жеке рефлексиялар.

Іздеу, сүзгі және көрініс URL параметрлерінде сақталады, сілтемені бөлісуге болады. Сайтта редактор интерфейсі жоқ; өзгерістер VS Code-та жасалады.

## GitHub Pages

1. GitHub-та жаңа репозиторий ашыңыз.
2. Осы папканың **ішіндегі** файлдарды репозиторий түбіріне жүктеңіз: `index.html`, қалған HTML, `css`, `js`, `assets`.
3. Settings → Pages → Build and deployment: Deploy from a branch.
4. `main` тармағын, `/(root)` папкасын таңдап, Save басыңыз.
5. GitHub берген Pages сілтемесін ашыңыз. Барлық жолдар салыстырмалы, сондықтан репозиторий атауынан тәуелсіз жұмыс істейді.

Құпия немесе жариялауға болмайтын деректерді қоспаңыз. Сайтқа қосылған материалдар жария репозиторийде қолжетімді болады.

## Техникалық ескертпелер

HTML5, CSS3, vanilla JavaScript. Google Fonts интернет бар кезде жүктеледі, болмаса жүйелік қаріптер қолданылады. GSAP + ScrollTrigger бөлімдердің қосымша анимациялары үшін, Lucide іздеу белгішесі үшін CDN арқылы қосылған. Олар жүктелмесе де негізгі сайт, CSS анимациялары, IntersectionObserver, іздеу және навигация жұмыс істейді. Қосымша белгішелер жергілікті SVG және мәтін таңбаларымен жасалған. `prefers-reduced-motion` ескерілген. SVG мұқабалары жергілікті, сыртқы кездейсоқ суреттер жоқ. Деректер plain text ретінде экрандалған. PDF preview браузер мүмкіндігіне байланысты; download баламасы бар. YouTube ойнатылуы видео авторының embedding рұқсатына және интернетке байланысты.

## Verification

Google Chrome with Playwright verified the landing CTA, all 15 week pages, previous/next boundaries, search and empty results, categories, grid/timeline switching and URL persistence, mobile navigation and Escape, image lightbox, missing PDF/video/audio handling, document download, and final-project actions with temporary browser-only fixtures. No example completed assignments or test media were saved. No JavaScript page errors were reported. Core features also passed with external CDNs blocked and reduced motion enabled.

The initial baseline contained no student files. The 12 imported PDF/DOCX assignments have since been checked as described below. MP4, MP3, PPTX and YouTube content has not been added or individually validated in this import. The website is published using GitHub Pages from the main branch root. To update it, commit and push changes to main.

Responsive checks passed across all six page templates at 320, 375, 390, 768, 1024, and 1440 pixels without horizontal overflow.

## Imported assignments — 7 December 2026

12 source Word documents were converted into PDFs and attached to 10 weeks. Week 02 and week 04 each have two assignments. Both the PDF and original DOCX are available. All source text was retained; pagination may differ from Word. The seven-column childhood storyboard uses landscape pages for readability.

| Week | Source document | PDF filename |
| --- | --- | --- |
| 01 | Zhanatayev Turar. SSW-1.docx | ssw-01.pdf |
| 02 | Жанатаев Тұрар семинар 2.docx | seminar-02.pdf |
| 02 | Zhanataev Turar SSW2.docx | ssw-02.pdf |
| 03 | Zhanatayev Turar. SSW-3.docx | ssw-03.pdf |
| 04 | Seminar 4. ZHANATAYEV TURAR.docx | seminar-04.pdf |
| 04 | SSW 4. Zhanatayev Turar.docx | ssw-04.pdf |
| 05 | SSW 5 Zhanataev Turar.docx | ssw-05.pdf |
| 07 | Zhanatayev Turar. SSW-7.docx | ssw-07.pdf |
| 09 | Zhanatayev Turar. SSW-9.docx | ssw-09.pdf |
| 10 | Zhanatayev Turar. 10 SSW.docx | ssw-10.pdf |
| 11 | Zhanatayev Turar SSW - 11.docx | ssw-11.pdf |
| 13 | SSW13 Zhanatayev Turar.docx | ssw-13.pdf |

Weeks 04, 07 and 13 are marked in progress because their supplied files still include unfilled placeholders (source credits, story topic, or author name). Those placeholders were not rewritten. Weeks 06, 08, 12, 14 and 15 have no supplied assignment files. No grades or assessment outcomes are implied by portfolio status.

PDF conversion used macOS textutil and Chrome print after Word and Pages automation did not respond. Paragraph styling, tables and hyperlinks were retained where supported; PDFs were checked for source text and page clipping.

## Vercel

The static site is configured in `vercel.json`. The production project is `turar-portfolio`, with the requested URL `https://turar-portfolio.vercel.app`. No build command or backend is needed. The GitHub repository is connected to Vercel, so pushes to main trigger production deployments. GitHub Pages continues to serve the same static source.
