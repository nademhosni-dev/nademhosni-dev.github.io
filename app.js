(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/201110245336';
const I={
 en:{trust:'Trusted work for SAMA, Etimad, STC, the Financial Academy and IPA',skip:'Skip to work',logoName:'Nadeem Hosni',nWork:'Work',nWorld:'World',nAbout:'About',nTools:'Tools',nAi:'AI',nHire:'Start a project',langBtn:'عربي',
  bub:'Coffee ☕ → frames → repeat',kicker:'Every frame tells a story',h1a:'I make ideas',h1b:'move.',
  lead:'9+ years taking projects from the first idea to the final cut: concept, script, design, animation and delivery. E-learning, brand films, campaigns and interactive work for clients across the Gulf, with AI in the pipeline and a human hand on every frame.',
  seeWork:'Watch the work ▶',wa:'Say hi on WhatsApp',gdDl:'Graphic Design Portfolio',s1:'years directing',s2:'films online',s3:'countries worked in',st1:'Art direction',st2:'Motion & interactive',st3:'Built for the Gulf',
  workH:'The work',workP:'Tap any film to play it. Every project here is real, made for real clients.',more:'Show all films',less:'Show fewer',nSocial:'Social',socH:'Social media',socP:'Short vertical films I wrote, animated and published on TikTok, YouTube, Instagram and Facebook. Each one lands an idea in about a minute, with the motion timed to the words.',aiTag:'AI-assisted',aiVoiceTag:'AI voice-over',filmLink:'Watch the film',
  worldH:'Made here, watched there',worldP:'Tap a pin to see the work from that country.',
  aboutH:"Hi, I'm Nadeem",
  about1:"I'm an art director. I take a project from the first idea to the final file: the concept, the script, the look, the animation and the cut.",
  about2:'Most of my work is Arabic e-learning, brand films, campaigns and explainers for government bodies, universities, banks and brands in Saudi Arabia, Qatar, the UAE and beyond. I have 5+ years in project management, running projects end to end on my own, and 9+ years in animation. I also do branding and social content.',
  about3:'I direct the look and the story myself, and I use AI where it makes the work better: graphics, 3D and transitions. The craft stays in my hands, so it never looks generic.',
  x1t:'Direction and concept',x1d:'The idea, the script and the look of the piece.',x2t:'Design and storyboards',x2d:'Style frames, characters and the visual system.',
  x3t:'Animation and build',x3d:'2D, motion and interactive builds, timed to the voice.',x4t:'Final cut and delivery',x4d:'Edit, sound and versions for every platform, in Arabic and English.',
  toolsH:'My toolbox',cH:'Got a project? Let\'s take it all the way.',cP:'Tell me what you need and I will reply with a plan and a price.',cBtn:'Message me on WhatsApp',foot:'Made with movement.',mWa:'Want something like this?',
  aiH:'AI in my work: my hands, amplified',aiP:'I can do every step of this by hand: write it, draw it, animate it, cut it. AI makes me faster and lets me go wider. I decide what is good. It never decides for me.',aiF:'The craft is mine. AI is the power tool.',storyH:'The story',journeyN:['Idea','Script','Style frames','Animation','Delivery'],journeyB:['Idea','Identity','Applications','Print','Handover'],
  aiSteps:[['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/></svg>','Ideas','AI throws out options in seconds. I pick, twist and sharpen the ones worth keeping.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3\"/></svg>','Writing','Scripts and copy start with AI and finish in my own voice.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/></svg>','Concepts','I visualize a concept early, so nobody has to guess what the film will feel like.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H18a3 3 0 0 0 3-3C21 7 17 3 12 3z\"/><circle cx=\"8\" cy=\"11\" r=\"1\"/><circle cx=\"12\" cy=\"7.5\" r=\"1\"/><circle cx=\"16\" cy=\"10\" r=\"1\"/></svg>','Images','Generated art, art-directed and cleaned up by hand in Illustrator and Photoshop.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/></svg>','Voice-over','AI voice-over for quick scratch tracks and finished narration.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M3 8l3-4h4L7 8M10 8l3-4h4l-3 4\"/></svg>','Video & animation','AI makes and animates shots. After Effects makes them mine.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M4 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v3H4v-4a2 2 0 1 0 0-4z\" /></svg>','Assembly','AI helps put the pieces together. I make the final cuts, timing and polish.']],
  films:'films',soon:'Details coming soon',waMsg:'Hi Nadeem, I saw your portfolio and I would like to talk about a project.',waMsgP:'Hi Nadeem, I watched "%s" on your portfolio and I would like something similar.',
  profH:'Profile',profP:'Where I have worked, who I have worked with, and how the work has grown.',
  compH:'Companies',clientH:'Clients and institutions',skillH:'Skills',devH:'How I keep developing',courseH:'Courses',eduH:'Education',earlyH:'Earlier experience',
  tl:[['2018–2022','Junior Animator','Almutahida Company'],['2022','Senior Animator','Almutahida Company'],['2022–2025','Senior Motion Graphics Designer','Dolf Technology'],['2026–now','Art Director','Ivory Training'],['','Instructor','YAT']],
  comp:['Almutahida Company','Dolf Technology','Ivory Training','B2B','Double7','Avanguard','Salam','Umami','E-Learning University of Excellence','Emirates'],
  client:['SAMA (Saudi Central Bank)','STC','Saudi Payments','Alinma Bank','Financial Academy','Accounting Merit Center','Insolvency Committee','TAQEEM','SOCPA','Public Prosecution','IPA','Ministry of Education','Saudi Electronic University','TVTC / Colleges of Excellence','Ministry of Aviation','National Center for Cybersecurity (NCEL)','National Cybersecurity Authority (NCA)','Ministry of Communications','Al Askan','Al-Fozan Academy','KFUPM','Saudi Arabian National Guard','Etimad Platform','Al-Adli Center','Know Ademy','Turathy','SCFBA','Family and Child Protection Center'],
  skills:['After Effects','Cinema 4D','Premiere Pro','Illustrator','Photoshop','Audition','Camtasia','Microsoft Office','Character rigging','Motion typography','Compositing','Colour correction','Audio sync','Storyboards','Style frames','2D animation pipelines','Team supervision'],
  dev:['Mentoring junior animators and reviewing their storyboards and reels.','Hands-on workshops in After Effects, Cinema 4D, character rigging, timing and appeal.','Keeping the pipeline current with AI tools: Google Flow, Higgsfield, Gemini, ChatGPT and Claude.'],
  course:['Maharat Tech: UI and UX Design','Maharat Tech: Instructional Design','Maharat Tech: Freelancing and Digital Marketplace Skills','Microsoft: AI content creation course, covering storyboards, image generation, video animation, graphic design, realistic video and voice recording'],
  edu:'Bachelor of Computers and Information, Information Systems, <bdi dir="ltr">2012–2016</bdi>.',
  early:'Before motion design: marketing, sales, tourism and domestic travel.',
  ribbon:['Art Direction','Brand Films','E-learning','Campaigns','Interactive','Branding & Social','AI-assisted','Arabic + English']},
 ar:{trust:'أعمال منفذة لـ ساما واعتماد وSTC والأكاديمية المالية ومعهد الإدارة العامة',skip:'تخطَّ إلى الأعمال',logoName:'نديم حسني',nWork:'الأعمال',nWorld:'العالم',nAbout:'نبذة',nTools:'الأدوات',nAi:'الذكاء الاصطناعي',nHire:'ابدأ مشروع',langBtn:'EN',
  bub:'قهوة ☕ ← فريمات ← تكرار',kicker:'كل فريم بيحكي',h1a:'أخلّي الأفكار',h1b:'تتحرك.',
  lead:'أكثر من 9 سنوات آخذ المشروع من الفكرة الأولى حتى النسخة النهائية: الفكرة والسكربت والتصميم والأنيميشن والتسليم. محتوى تعليمي وأفلام براند وحملات وأعمال تفاعلية لعملاء في الخليج، بالذكاء الاصطناعي في خط الإنتاج ويد بشرية على كل لقطة.',
  seeWork:'شاهد الأعمال ▶',wa:'كلّمني واتساب',gdDl:'بورتفوليو تصميم جرافيك',s1:'سنوات إدارة فنية',s2:'فيلم منشور',s3:'دول اشتغلت فيها',st1:'إدارة فنية',st2:'موشن وتفاعلي',st3:'مصنوع للخليج',
  workH:'الأعمال',workP:'اضغط على أي فيلم لتشاهده. كل مشروع هنا حقيقي ومنفّذ لعملاء حقيقيين.',more:'عرض كل الأفلام',less:'عرض أقل',nSocial:'سوشيال',socH:'سوشيال ميديا',socP:'ريلز قصيرة كتبتها وحرّكتها ونشرتها على تيك توك ويوتيوب وإنستجرام وفيسبوك. كل واحدة فيها فكرة تخلص في دقيقة، والحركة متزامنة مع الكلام.',aiTag:'بالذكاء الاصطناعي',aiVoiceTag:'تعليق صوتي بالـAI',filmLink:'شاهد الفيلم',
  worldH:'صُنع هنا، يُشاهد هناك',worldP:'اضغط على أي دبوس لترى أعمال تلك الدولة.',
  aboutH:'أهلًا، أنا نديم',
  about1:'أنا مدير فني، وآخذ المشروع من أول فكرة حتى الملف النهائي: الفكرة والسكربت والشكل والأنيميشن والمونتاج.',
  about2:'أغلب أعمالي محتوى تعليمي بالعربية وأفلام براند وحملات وشروحات لجهات حكومية وجامعات وبنوك وعلامات تجارية في السعودية وقطر والإمارات وغيرها. لدي أكثر من 5 سنوات خبرة في إدارة المشاريع، أديرها من الألف إلى الياء بنفسي، وأكثر من 9 سنوات في الأنيميشن. وأعمل أيضًا في الهوية والسوشيال ميديا.',
  about3:'أدير الشكل والقصة بنفسي، وأستخدم الذكاء الاصطناعي حيث يحسّن العمل: الرسومات والثلاثي الأبعاد والانتقالات. الحرفة تبقى في يدي، فلا يبدو العمل نمطيًا.',
  x1t:'الإدارة والفكرة',x1d:'الفكرة والسكربت وشكل العمل.',x2t:'التصميم والستوري بورد',x2d:'ستايل فريمز وشخصيات ونظام بصري.',
  x3t:'الأنيميشن والتنفيذ',x3d:'ثنائي الأبعاد وموشن وتفاعلي متزامن مع الصوت.',x4t:'المونتاج النهائي والتسليم',x4d:'مونتاج وصوت ونسخ لكل منصة، بالعربية والإنجليزية.',
  toolsH:'صندوق أدواتي',cH:'عندك مشروع؟ خلّينا نمشيه من الفكرة للنهاية.',cP:'قل لي ماذا تحتاج وسأرد عليك بخطة وسعر.',cBtn:'راسلني على واتساب',foot:'صُنع بالحركة.',mWa:'تريد شيئًا مثل هذا؟',
  aiH:'الذكاء الاصطناعي في عملي: يدي، بقوة أكبر',aiP:'أستطيع تنفيذ كل خطوة هنا بيدي: أكتبها وأرسمها وأحرّكها وأقصّها. الذكاء الاصطناعي يجعلني أسرع ويوسّع مجال عملي. أنا من يقرر ما هو جيد، وهو لا يقرر عني.',aiF:'الحرفة لي. والذكاء الاصطناعي هو الأداة القوية.',storyH:'القصة',journeyN:['الفكرة','السكربت','ستايل فريمز','الأنيميشن','التسليم'],journeyB:['الفكرة','الهوية','التطبيقات','الطباعة','التسليم'],
  aiSteps:[['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/></svg>','الأفكار','الذكاء الاصطناعي يطرح خيارات في ثوانٍ. وأنا أختار وأطوّر وأشحذ ما يستحق البقاء.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3\"/></svg>','الكتابة','النصوص والسكربتات تبدأ بالذكاء الاصطناعي وتنتهي بصوتي أنا.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/></svg>','تصوّر المفهوم','أجسّد الفكرة مبكرًا، فلا يضطر أحد لتخمين شكل الفيلم وإحساسه.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H18a3 3 0 0 0 3-3C21 7 17 3 12 3z\"/><circle cx=\"8\" cy=\"11\" r=\"1\"/><circle cx=\"12\" cy=\"7.5\" r=\"1\"/><circle cx=\"16\" cy=\"10\" r=\"1\"/></svg>','الصور','صور مولّدة بتوجيه فني، أنظّفها وأضبطها يدويًا في إليستريتور وفوتوشوب.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/></svg>','التعليق الصوتي','تعليق صوتي بالذكاء الاصطناعي لمسودات سريعة وسرد نهائي.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M3 8l3-4h4L7 8M10 8l3-4h4l-3 4\"/></svg>','الفيديو والأنيميشن','الذكاء الاصطناعي يصنع اللقطات ويحرّكها. وأفتر إفكتس يجعلها لي.'],['<svg viewBox="0 0 24 24" fill="none" stroke="#7fe9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=\"M4 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v3H4v-4a2 2 0 1 0 0-4z\" /></svg>','التجميع','يساعدني الذكاء الاصطناعي في تجميع القطع، وأنا أضع القصّات النهائية والتوقيت واللمسة الأخيرة.']],
  films:'أفلام',soon:'التفاصيل قريبًا',waMsg:'مرحبًا نديم، شاهدت موقعك وأرغب في الحديث عن مشروع.',waMsgP:'مرحبًا نديم، شاهدت "%s" في موقعك وأرغب في شيء مشابه.',
  profH:'الملف المهني',profP:'أين عملت، ومع من، وكيف تطوّر العمل.',
  compH:'الشركات',clientH:'العملاء والجهات',skillH:'المهارات',devH:'كيف أطوّر نفسي',courseH:'الدورات',eduH:'التعليم',earlyH:'خبرة سابقة',
  tl:[['2018–2022','أنيميتور مبتدئ','شركة المتحدة'],['2022','أنيميتور أول','شركة المتحدة'],['2022–2025','مصمم موشن جرافيك أول','دولف تكنولوجي'],['2026–الآن','مدير فني','آيفوري للتدريب'],['','مدرب','YAT']],
  comp:['شركة المتحدة','دولف تكنولوجي','آيفوري للتدريب','B2B','Double7','Avanguard','Salam','Umami','E-Learning University of Excellence','Emirates'],
  client:['ساما (البنك المركزي السعودي)','STC','المدفوعات السعودية','بنك الإنماء','الأكاديمية المالية','Accounting Merit Center','لجنة الإفلاس','تقييم: الهيئة السعودية للمقيّمين المعتمدين','الهيئة السعودية للمراجعين والمحاسبين','النيابة العامة','معهد الإدارة العامة','وزارة التعليم','الجامعة السعودية الإلكترونية','المؤسسة العامة للتدريب التقني والمهني / كليات التميز','وزارة الطيران','المركز الوطني للأمن السيبراني (NCEL)','الهيئة الوطنية للأمن السيبراني','وزارة الاتصالات','الإسكان','أكاديمية الفوزان','جامعة الملك فهد للبترول والمعادن','الحرس الوطني السعودي','منصة اعتماد','Al-Adli Center','Know Ademy','تراثي','SCFBA','مركز حماية الأسرة والطفل'],
  skills:['أفتر إفكتس','سينما 4D','بريمير برو','إليستريتور','فوتوشوب','أوديشن','كامتازيا','مايكروسوفت أوفيس','تحريك الشخصيات','التايبوغرافي المتحرك','الكومبوزيتنج','تصحيح الألوان','مزامنة الصوت','ستوري بورد','ستايل فريمز','خطوط إنتاج الأنيميشن ثنائي الأبعاد','إدارة الفريق'],
  dev:['تدريب الأنيميتورز الجدد ومراجعة الستوري بورد والأعمال.','ورش عملية في أفتر إفكتس وسينما 4D وتحريك الشخصيات والتوقيت والجاذبية.','تحديث خط الإنتاج بأدوات الذكاء الاصطناعي: Google Flow وHiggsfield وGemini وChatGPT وClaude.'],
  course:['مهارات تك: تصميم واجهات وتجربة المستخدم','مهارات تك: التصميم التعليمي','مهارات تك: العمل الحر ومهارات السوق الرقمي','مايكروسوفت: دورة إنشاء المحتوى بالذكاء الاصطناعي، وتشمل الستوري بورد وتوليد الصور وتحريك الفيديو وتصميم الجرافيك والفيديو الواقعي وتسجيل الصوت'],
  edu:'بكالوريوس الحاسبات والمعلومات، نظم المعلومات، <bdi dir="ltr">2012–2016</bdi>.',
  early:'قبل الموشن جرافيك: تسويق ومبيعات وسياحة وسفر داخلي.',
  ribbon:['إدارة فنية','أفلام براند','محتوى تعليمي','حملات','أعمال تفاعلية','هوية وسوشيال','بمساعدة الذكاء الاصطناعي','عربي + إنجليزي']}
};
const TOOLS=[['Ae','After Effects','#8b5cf6'],['Pr','Premiere Pro','#6a3df0'],['Ai','Illustrator','#ff8a1f'],['Ps','Photoshop','#3b6cff'],['AI','Google Flow','#2fd9a7'],['AI','Higgsfield','#ff5d73'],['AI','Gemini','#3b6cff'],['AI','ChatGPT','#1b9a76'],['AI','Claude','#d9733b']];
let lang=(new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||'ar');if(!I[lang])lang='ar';
let tag='all',expanded=false,selPlace=null;
const T=k=>I[lang][k];
const CAPS_AR={"28-day course": "كورس ٢٨ يوم","Bottle on set": "العبوة في المشهد","Brand style board": "لوحة ستايل البراند","Business card — 90 × 55 mm": "كارت فيزيت — 90 × 55 مم","Card cover": "غلاف الكارت","Colour & type": "الألوان والخطوط","Composition": "تركيب","Cover": "الغلاف","Cross-section": "مقطع عرضي","Facebook cover — 1640 × 624": "غلاف فيسبوك — 1640 × 624","Flat lay": "فلات لاي","Guidelines": "دليل الهوية","Identity sheet": "شيت الهوية","In the room": "جوه الأوضة","In use": "وقت الاستخدام","Interior": "الإنترفير","Jar on set": "البرطمان في المشهد","Label detail": "تفصيلة اللابل","Launch announcement": "إعلان الإطلاق","Lit": "مولّع","Logo suite": "مجموعة اللوجو","Menu": "المنيو","Menu — cover and interior": "المنيو — الغلاف والداخل","Nine rooms": "تسع أوض","On the counter": "على الكاونتر","Pack faces": "أوجه الباكيت","Packaging": "التغليف","Portrait": "بورتريه","Post — 1080 × 1080": "بوست — 1080 × 1080","Post — 1080 × 1350": "بوست — 1080 × 1350","Pouch on set": "الباكيت في المشهد","Print detail": "تفصيلة مطبوعة","Print macro": "ماكرو المطبوعة","Shopfront signage": "لافتة الواجهة","Signage": "اللافتات","Stationery": "المطبوعات","Story — 1080 × 1920": "ستوري — 1080 × 1920","System at a glance": "النظام في نظرة","The instruction": "التعليمة","The mark": "الرمز","The nine": "التسعة","The range": "المجموعة","The three scents": "التلات ريحات","Tube on set": "الأنبوبة في المشهد","Uniform": "اليونيفورم","Voice & tone": "نبرة الصوت"};
const capText=s=>s?(lang==='ar'&&CAPS_AR[s]?CAPS_AR[s]:s):'';
const arNum=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
const capFor=(s,img)=>{let t=capText(s);if(!t)return t;
  if(img&&img.naturalWidth&&img.naturalHeight&&/×/.test(t)&&!/mm/.test(t))
    t=t.replace(/(\d+)\s*×\s*(\d+)/,()=>img.naturalWidth+' × '+img.naturalHeight);
  return t.replace(/(\d+\s*×\s*\d+(\s*mm)?)/g,'\u2066$1\u2069');};
const P=window.PROJECTS,PL=window.PLACES;
{const e=document.querySelector('[data-count="24"]');if(e){const n=P.reduce((a,p)=>a+(p.videos||[]).length,0);e.dataset.count=n;e.textContent=n}}
{const e=document.querySelector('[data-i="s3"]');const b=e&&e.previousElementSibling;if(b){const n=new Set(P.flatMap(p=>[].concat(p.country||[]))).size;b.dataset.count=n;b.textContent=n}}

function applyLang(){
 const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';localStorage.setItem('lang',lang);
 $$('[data-i]').forEach(e=>{const v=I[lang][e.dataset.i];if(v!==undefined)e.textContent=v});
 $('#myphoto').alt=lang==='ar'?'نديم حسني':'Nadeem Hosni';
 $('#mWa').href=WA+'?text='+encodeURIComponent(T('waMsg'));
 document.title=lang==='ar'?'نديم حسني | مدير فني · إدارة فنية من الفكرة للتسليم | Nadeem Hosni':'Nadeem Hosni | Art Director · Creative Direction from Idea to Final Cut | نديم حسني';
 const r=T('ribbon').map(x=>`<span>${x}</span><i>✦</i>`).join('');$('#ribbon').innerHTML=r+r+r+r;
 $('#aiGrid').innerHTML=T('aiSteps').map((x,i)=>`<li class="ai-c a${i%4}" style="--d:${i*70}ms"><span class="em">${x[0]}</span><b>${x[1]}</b><p>${x[2]}</p></li>`).join('');
 renderProfile();renderFilters();renderGrid();renderReels();renderChips();renderPlace();layoutPins();
}
function renderReels(){
 const el=$('#reels');if(!el)return;const R=window.REELS||[];
 const badge=b=>b==='ai'?`<span class="rbadge ai">${T('aiTag')}</span>`:b==='voice'?`<span class="rbadge vo">${T('aiVoiceTag')}</span>`:'';
 const lab=k=>k==='tiktok'?'TikTok':k==='youtube'?'YouTube':T('filmLink');
 el.innerHTML=R.map((r,i)=>`<article class="reel" style="animation-delay:${i*60}ms">
  <div class="ph"><img loading="lazy" src="${r.poster}" alt="${r.t[lang]}" width="540" height="960"><span class="rdur">${r.dur}</span></div>
  <div class="tx">${badge(r.badge)}<h3>${r.t[lang]}</h3><p>${r.d[lang]}</p>
   <div class="lk">${r.links.map(l=>`<a href="${l.u}" target="_blank" rel="noopener">${lab(l.k)}</a>`).join('')}</div>
  </div></article>`).join('');
}
function renderProfile(){
 const t=I[lang];
 const li=x=>`<li>${x}</li>`;
 $('#timeline').innerHTML=t.tl.map(x=>`<li><span class="y"><bdi>${x[0]}</bdi></span><span class="r">${x[1]?`<b>${x[1]}</b>`:''}${x[2]?`<em>${x[2]}</em>`:''}</span></li>`).join('');
 $('#compList').innerHTML=t.comp.map(li).join('');
 $('#clientList').innerHTML=t.client.map(li).join('');
 $('#skillList').innerHTML=t.skills.map(li).join('');
 $('#devList').innerHTML=t.dev.map(li).join('');
 $('#courseList').innerHTML=t.course.map(li).join('');
 $('#eduT').innerHTML=t.edu;
 $('#earlyT').textContent=t.early;
}
function renderFilters(){
 const used=['all',...new Set(P.map(p=>p.tag))];
 $('#filters').innerHTML=used.map(k=>`<button role="tab" data-t="${k}" aria-selected="${k===tag}">${window.TAGS[k][lang]}</button>`).join('');
 $$('#filters button').forEach(b=>b.onclick=()=>{tag=b.dataset.t;if(tag!=='all')expanded=true;renderFilters();renderGrid()});
}
function card(p,i){
 const tl=p.t[lang],n=(p.videos||[]).length+(p.gifs||[]).length+(p.imgs||[]).length;
 const thumb=p.thumb?`<img loading="lazy" src="${p.thumb}" alt="${tl}">`:(p.gifs&&p.gifs.length)?`<img class="g" loading="lazy" src="${(p.posters&&p.posters[0])||p.gifs[0]}" alt="${tl}">`:(p.imgs&&p.imgs.length)?`<img class="g" loading="lazy" src="${p.imgs[0]}" alt="${tl}">`:`<img loading="lazy" src="t_${String(p.videos[0]).split(':')[0]}.jpg" alt="${tl}">`;
 return `<button class="pc" style="animation-delay:${Math.min(i,12)*50}ms${p.pdf?';display:flex;flex-direction:column':''}" data-id="${p.id}" aria-label="${tl}">
  <div class="th">${thumb}<span class="tg">${window.TAGS[p.tag][lang]}</span>${n>1?`<span class="nv">${n}${p.imgs?'':' ▶'}</span>`:''}${p.imgs?'':'<span class="play">▶</span>'}</div>
  <div class="tx"><h3>${tl}</h3><p>${p.a[lang]}</p></div></button>`;
}
function renderGrid(){
 let list=P.filter(p=>tag==='all'||p.tag===tag);
 if(tag==='all'&&!expanded)list=list.filter(p=>p.featured);
 $('#grid').innerHTML=list.map(card).join('');
 $$('#grid .pc').forEach(c=>c.onclick=()=>openProject(c.dataset.id));
 const hasMore=tag==='all'&&P.some(p=>!p.featured);
 $('#moreBtn').parentElement.classList.toggle('hidden',!hasMore);
 $('#moreBtn').firstChild.textContent=expanded?T('less'):T('more');
}
$('#moreBtn').onclick=()=>{expanded=!expanded;renderGrid();if(!expanded)$('#work').scrollIntoView()};

/* modal */
let curP=null;
function setVideo(id,v){
 const meta=window.VMETA&&window.VMETA[id];
 const el=$('#player');el.className='player'+(meta&&meta.h>meta.w?' tall':'');
 if(String(id).startsWith('yt:')){el.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${String(id).slice(3)}?rel=0&modestbranding=1&autoplay=1" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen title="${curP.t[lang]}"></iframe>`;}
 else if(String(id).startsWith('tt:')){el.innerHTML=`<iframe src="https://www.tiktok.com/embed/v2/${String(id).slice(3)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${curP.t[lang]}"></iframe>`;}
 else if(String(id).startsWith('file:')){el.innerHTML=`<video src="${String(id).slice(5)}" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;background:#000"></video>`;}
 else el.innerHTML=`<iframe src="https://player.vimeo.com/video/${String(id).split(':')[0]}?${String(id).includes(':')?'h='+String(id).split(':')[1]+'&':''}dnt=1&autoplay=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${curP.t[lang]}"></iframe>`;
 $$('#vtabs button').forEach((b,i)=>b.classList.toggle('on',i===v));
}
function setGif(src,v){
 const el=$('#player');el.className='player';
 el.innerHTML=`<img src="${src}" alt="${curP.t[lang]}">`;
 $$('#vtabs button').forEach((b,i)=>b.classList.toggle('on',i===v));
}
function setImg(src,v){
 const el=$('#player');el.className='player';
 el.style.aspectRatio='';el.style.height='';el.style.width='';
 el.innerHTML=`<img src="${src}" alt="${curP.t[lang]}">`;
 const im=el.querySelector('img');
 el.style.background='transparent';
 const fit=()=>{const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;
   /* measure the parent's content box, not its border box: padding must not be overflowed
      (in RTL an over-wide box hangs off the inline-start edge and the artwork gets clipped) */
   let host=1120;const pa=el.parentElement;
   if(pa){const cs=getComputedStyle(pa);host=pa.getBoundingClientRect().width
     -parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0)
     -parseFloat(cs.borderLeftWidth||0)-parseFloat(cs.borderRightWidth||0);}
   const maxW=Math.min(host,1120), maxH=Math.max(240,window.innerHeight*0.62);
   let W=maxW,H=W*h/w;
   if(H>maxH){H=maxH;W=H*w/h;}
   el.style.aspectRatio='auto';el.style.width=Math.floor(W)+'px';el.style.height=Math.floor(H)+'px';};
 if(im.complete)fit();else im.onload=fit;
 window.__fitImg=fit;
 const cp=$('#pcap');if(cp)cp.textContent=capFor((curP.caps&&curP.caps[v])||'',im);
 $$('#vtabs button').forEach((b,i)=>b.classList.toggle('on',i===v));
}
function openProject(id){
 curP=P.find(p=>p.id===id);if(!curP)return;
 const _pc=$('#pcap');if(_pc)_pc.textContent='';
 $('#mTitle').textContent=curP.t[lang];$('#mAbout').textContent=curP.a[lang];
 const pdfLink=$('#mPdf');pdfLink.classList.toggle('hidden',!curP.pdf);
 if(curP.pdf){pdfLink.href=curP.pdf.src;pdfLink.textContent=curP.pdf.label[lang];}
 else {pdfLink.removeAttribute('href');pdfLink.textContent='';}
 const st=curP.s?curP.s[lang]:'';$('#mStory').classList.toggle('hidden',!st);$('#mStoryT').textContent=st;
 $('#journey').innerHTML=T(curP.tag==='brand'?'journeyB':'journeyN').map(x=>`<li>${x}</li>`).join('');$('#journey').classList.toggle('hidden',!st);
 $('#mWa').href=WA+'?text='+encodeURIComponent(T('waMsgP').replace('%s',curP.t[lang]));
 const isImg=!!(curP.imgs&&curP.imgs.length),isGif=!!(curP.gifs&&curP.gifs.length),media=isImg?curP.imgs:isGif?curP.gifs:curP.videos;
 $('#vtabs').innerHTML=media.length>1?media.map((v,i)=>isImg?`<button data-v="${i}" class="${i===0?'on':''}" title="${capFor((curP.caps&&curP.caps[i])||'')}"><img src="${v}" alt="" loading="eager" decoding="sync"></button>`:`<button data-v="${i}">${i+1}</button>`).join(''):'';
 const _vc=$('#vcount'); if(_vc){const _n=media.length;let _s='';if(_n>1){if(lang==='ar'){const _w=isImg?(_n===2?'صورتين':_n<=10?'صور':'صورة'):(_n===2?'فيلمين':_n<=10?'أفلام':'فيلم');_s=_n===2?_w:arNum(_n)+' '+_w;}else{_s=_n+' '+(isImg?'images':'films');}}_vc.textContent=_s;}
 $$('#vtabs button').forEach((b,i)=>b.onclick=()=>isImg?setImg(media[i],i):isGif?setGif(media[i],i):setVideo(media[i],i));
 $('#modal').hidden=false;document.body.style.overflow='hidden';isImg?setImg(media[0],0):isGif?setGif(media[0],0):setVideo(curP.videos[0],0);
 if(location.hash!=='#p='+curP.id)history.replaceState(null,'','#p='+curP.id);
 $('#modal .x').focus();
}
function closeModal(){$('#modal').hidden=true;$('#player').innerHTML='';document.body.style.overflow='';
 if(/^#p=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)}
$$('[data-close]').forEach(e=>e.onclick=closeModal);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal()});
addEventListener('resize',()=>{if(!$('#modal').hidden&&window.__fitImg)window.__fitImg()});

/* tools */
$('#toolsList').innerHTML=TOOLS.map(t=>`<div class="tool"><i style="background:${t[2]}">${t[0]}</i>${t[1]}</div>`).join('');

/* places */
function placeProjects(k){return P.filter(p=>p.country===k||(Array.isArray(p.country)&&p.country.includes(k)))}
function renderChips(){
 $('#chips').innerHTML=Object.keys(PL).map(k=>{const n=placeProjects(k).length;return `<button data-k="${k}" class="${k===selPlace?'on':''}">${PL[k].n[lang]} ${n?`<small>${n}</small>`:''}</button>`}).join('');
 $$('#chips button').forEach(b=>b.onclick=()=>selectPlace(b.dataset.k));
}
function renderPlace(){
 const c=$('#placeCard');if(!selPlace){c.hidden=true;return}
 const pl=PL[selPlace],ps=placeProjects(selPlace);c.hidden=false;
 c.innerHTML=`<h4>${pl.n[lang]}</h4>`+(pl.note?`<em>${pl.note[lang]}</em>`:'')+(ps.length?`<div class="pl">${ps.map(p=>`<button data-id="${p.id}">▶ ${p.t[lang]}</button>`).join('')}</div>`:(pl.pending?'':`<em>${T('soon')}</em>`));
 $$('#placeCard .pl button').forEach(b=>b.onclick=()=>openProject(b.dataset.id));
}
function selectPlace(k){selPlace=selPlace===k?null:k;renderChips();renderPlace();$$('.pin').forEach(p=>p.classList.toggle('on',p.dataset.k===selPlace))}
const LAB={eg:'l',sa:'l',qa:'b',ae:'r',jo:'r',sy:'l',az:'r',am:'t',kz:'t',us:'r',tr:'b',ge:'t',id:'b',vn:'r',th:'b'};
function buildPins(){
 $('#pins').innerHTML=Object.keys(PL).map(k=>`<button class="pin" data-k="${k}" aria-label="${PL[k].n.en}"><span class="dot"></span><span class="lb ${LAB[k]}"></span></button>`).join('');
 $$('.pin').forEach(p=>p.onclick=()=>selectPlace(p.dataset.k));
}
function layoutPins(){$$('.pin').forEach(p=>p.querySelector('.lb').textContent=PL[p.dataset.k].n[lang])}

/* globe */
const cv=$('#globe'),ctx=cv.getContext('2d');let W=0,H=0,DPR=1;
function size(){DPR=Math.min(devicePixelRatio||1,2);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR}
addEventListener('resize',()=>{size();settled=false});let settled=false;
const LAND=window.LAND,RAD=Math.PI/180;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const easeOut=t=>1-Math.pow(1-t,3);
const easeBack=t=>{const c1=1.4,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
const WP=new URLSearchParams(location.search).get('wp');
let T0=null;function progress(){if(WP!==null)return +WP;if(T0===null)T0=performance.now();return clamp((performance.now()-T0)/7000)}
let tPrev=performance.now(),idle=0;
function proj(lon,lat,S){
 // S: {R,cx,cy,lon0,lat0,e,k,fx,fy}
 const dl=(lon-S.lon0)*RAD,ph=lat*RAD;
 const gx=S.R*Math.cos(ph)*Math.sin(dl),gy=-S.R*(Math.cos(S.lat0)*Math.sin(ph)-Math.sin(S.lat0)*Math.cos(ph)*Math.cos(dl));
 const front=Math.sin(S.lat0)*Math.sin(ph)+Math.cos(S.lat0)*Math.cos(ph)*Math.cos(dl)>0;
 const fx=(lon-S.flon)*S.k,fy=-(lat-S.flat)*S.k;
 const e=S.e;
 return {x:S.cx+gx*(1-e)+fx*e,y:S.cy+gy*(1-e)+fy*e,front,vis:front?1:clamp((e-.1)/.5)};
}
let GC=null,GX=null,GI=null,TEX=null,TD=null;
function ensureTex(){if(TEX)return;TEX=document.createElement('canvas');TEX.width=2048;TEX.height=1024;const c=TEX.getContext('2d');
 c.fillStyle='#e8e5d8';c.strokeStyle='#9aa89a';c.lineWidth=1;c.lineJoin='round';
 const X=lon=>(lon+180)/360*2048,Y=lat=>(90-lat)/180*1024;
 window.POLY.forEach(r=>{
  const pts=[];let prev=null;
  r.forEach(p=>{let lo=p[0];if(prev!==null){while(lo-prev>180)lo-=360;while(prev-lo>180)lo+=360}pts.push([lo,p[1]]);prev=lo});
  const d=pts[pts.length-1][0]-pts[0][0];
  if(Math.abs(d)>180){const pl=(pts.reduce((a,p)=>a+p[1],0)/pts.length)>0?90:-90;pts.push([pts[pts.length-1][0],pl],[pts[0][0],pl])}
  [-360,0,360].forEach(off=>{c.beginPath();pts.forEach((p,j)=>{j?c.lineTo(X(p[0]+off),Y(p[1])):c.moveTo(X(p[0]+off),Y(p[1]))});c.closePath();c.fill();c.stroke()});
 });
 TD=c.getImageData(0,0,2048,1024).data}
function frame(now){
 requestAnimationFrame(frame);
 const dt=(now-tPrev)/1000;tPrev=now;
 const sr=$('#stage').getBoundingClientRect();if(sr.bottom<0||sr.top>innerHeight)return;
 if(!W)size();
 if(settled)return;
 const p=REDUCE?1:progress();
 const spinP=easeOut(clamp(p/.42)),e=REDUCE?1:easeBack(clamp((p-.40)/.38));
 if(p<.03)idle+=dt*25;
 const narrow=W<700;
 const S={cx:W/2,cy:H/2,R:Math.min(W,H)*.42,lat0:20*RAD,lon0:(45-(1-spinP)*540+idle),e,flon:12,flat:18,k:Math.min(W/335,(H-20)/140)};
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
 // ocean morph: circle -> full panel
 const ee=clamp(e,0,1.0),ex=Math.min(e,1.04);
 const gw=S.R*2,gh=S.R*2;const pw=gw+(W-6-gw)*ex,ph2=gh+(H-6-gh)*ex;
 const rad=S.R+(24-S.R)*clamp(ex);
 ctx.lineWidth=1.5;
 ctx.save();ctx.translate(S.cx,S.cy);
  ctx.beginPath();ctx.roundRect(-pw/2,-ph2/2,pw,ph2,rad);ctx.fillStyle='#cfe3f2';ctx.fill();ctx.strokeStyle='rgba(30,60,100,.35)';ctx.stroke();
 ctx.clip();
 ctx.translate(-S.cx,-S.cy);
 // graticule feel in flat state
 // land: real country outlines, drawn from an equirectangular texture
 ensureTex();
 const eC=clamp(e);
 if(eC<1){
  const R=Math.round(S.R),D=R*2;
  if(!GC||GC.width!==D){GC=document.createElement('canvas');GC.width=GC.height=D;GX=GC.getContext('2d');GI=GX.createImageData(D,D)}
  const px=GI.data,cl=Math.cos(S.lat0),sl=Math.sin(S.lat0),TW=TEX.width,TH=TEX.height;let o=0;
  for(let j=0;j<D;j++){const y=-(j+.5-R)/R;for(let i=0;i<D;i++,o+=4){const x=(i+.5-R)/R,r2=x*x+y*y;
   if(r2>=1){px[o+3]=0;continue}
   const z=Math.sqrt(1-r2),sp=y*cl+z*sl,cd=z*cl-y*sl;
   const lat=Math.asin(sp)/RAD;let lon=S.lon0+Math.atan2(x,cd)/RAD;lon=((lon+180)%360+360)%360-180;
   const tx=Math.min(TW-1,Math.max(0,((lon+180)/360*TW)|0)),ty=Math.min(TH-1,Math.max(0,((90-lat)/180*TH)|0));
   const t=(ty*TW+tx)*4;px[o]=TD[t];px[o+1]=TD[t+1];px[o+2]=TD[t+2];px[o+3]=TD[t+3];
  }}
  GX.putImageData(GI,0,0);
  ctx.globalAlpha=1-eC;ctx.drawImage(GC,S.cx-R,S.cy-R);
 }
 if(eC>0){
  const sc=.55+.45*Math.min(1,eC/.9);const kk=S.k*sc;
  ctx.globalAlpha=Math.min(1,eC*1.4);
  ctx.drawImage(TEX,S.cx+(-180-S.flon)*kk,S.cy-(90-S.flat)*kk,360*kk,180*kk);
 }
 ctx.globalAlpha=1;ctx.restore();
 // pins
 $$('.pin').forEach(el=>{
  const pl=PL[el.dataset.k],q=proj(pl.lon,pl.lat,e>.82?Object.assign({},S,{e:1}):S);
  const show=e>.82&&q.x>10&&q.x<W-10&&q.y>30&&q.y<H-6;
  el.style.opacity=show?1:0;el.style.pointerEvents=show?'auto':'none';
  el.style.left=q.x+'px';el.style.top=q.y+'px';
 });
 if(p>=1&&e>=.99)settled=true;
}
window.addEventListener('load',()=>{size()});
window.VMETA=window.VMETA||{};
buildPins();applyLang();
$('#langBtn').onclick=()=>{lang=lang==='ar'?'en':'ar';applyLang()};
const _mb=$('#menuBtn');if(_mb){const _nv=$('#nav');_mb.onclick=()=>{const o=_nv.classList.toggle('open');_mb.setAttribute('aria-expanded',o?'true':'false')};$$('#nav .links a').forEach(x=>x.onclick=()=>{_nv.classList.remove('open');_mb.setAttribute('aria-expanded','false')});}
$('#yr').textContent=new Date().getFullYear();
// counters
(function(){const els=$$('[data-count]');els.forEach(el=>{const to=+el.dataset.count;let s=null;el.textContent='0';const run=t=>{s=s||t;const k=clamp((t-s)/1400);el.textContent=Math.round(easeOut(k)*to)+(el.dataset.plus?'+':'');if(k<1)requestAnimationFrame(run)};setTimeout(()=>requestAnimationFrame(run),700)})})();
requestAnimationFrame(frame);
if(WP!==null)setTimeout(()=>{document.documentElement.style.scrollBehavior='auto';$('#world').scrollIntoView()},100);

/* deep links: /#p=<project-id> opens that project */
function openFromHash(){if(location.hash==='#social'){if(P.some(p=>p.id==='social-media'))openProject('social-media');return}const m=location.hash.match(/^#p=(.+)$/);if(!m)return;const id=decodeURIComponent(m[1]);if(P.some(p=>p.id===id))openProject(id)}
addEventListener('hashchange',openFromHash);
openFromHash();
})();


document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pc');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}});



