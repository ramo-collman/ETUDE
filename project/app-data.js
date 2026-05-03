// ============================================================
// APP DATA - BAC Sciences Humaines Study Platform
// Moroccan BAC content for Arabic and Geography
// ============================================================

window.APP_DATA = {
  student: {
    name: "Yasmine",
    level: 3,
    xp: 1240,
    xpToNext: 2000,
    streak: 7,
    avatar: null,
    joinDate: "2026-01-15",
    motto: "كل يوم خطوة صغيرة نحو الباك بثقة وهدوء"
  },

  motivationalMessages: {
    tender: [
      "أنا فخورة بك، تقدّمك واضح وجميل ❤️",
      "خطوة اليوم تكفي. المهم أنك واصلتِ.",
      "أنتِ تتعلمين بذكاء، وليس بسرعة فقط.",
      "خذي نفسا هادئا، الدرس صار أقرب إليك.",
      "You improved in this lesson ❤️"
    ],
    energetic: [
      "هيا بنا، حصة قصيرة لكنها قوية!",
      "اليوم مناسب لاختبار صغير قبل الباك.",
      "أنتِ في وضع التركيز، واصلي.",
      "BAC mode: فهم، تدريب، ثقة.",
      "ممتاز! نقطة أخرى في طريق التفوق."
    ],
    calm: [
      "الجهد الهادئ يبني نتائج كبيرة.",
      "راجعي الفكرة الأساسية ثم انتقلي للتمرين.",
      "كل خطأ هو إشارة ذكية لما سنراجعه.",
      "التدرج أفضل من الضغط. أنتِ على الطريق.",
      "اليوم نثبت المعرفة، وغدا نسرع."
    ],
    celebrations: [
      "احتفال صغير: لقد أتممتِ مهمة جديدة ❤️",
      "رائع! تحسن واضح في هذا المسار.",
      "You improved in this lesson ❤️",
      "أحسنتِ، هذا بالضبط ما يفعله طالب باك ذكي.",
      "ممتاز، الذاكرة بدأت تمسك بالخيط."
    ]
  },

  subjects: {
    geography: {
      id: "geo",
      name: "الجغرافيا",
      nameAr: "الجغرافيا",
      nameFr: "Geographie",
      color: "#5b8dee",
      icon: "🌍",
      progress: 58,
      chapters: [
        {
          id: "geo-general",
          title: "الجغرافيا العامة",
          titleAr: "الجغرافيا العامة",
          summary: "مفاهيم المجال والتنمية والموارد مع دعم بالخرائط والتمارين.",
          lessons: [
            { id: "geo-general-1", type: "دروس", title: "مفهوم التنمية: تعدد المقاربات والتقسيمات الكبرى للعالم", done: true, resources: { video: true, pdf: "docs/geography/development.pdf", exercises: 3, maps: 1 } },
            { id: "geo-general-2", type: "ملخصات", title: "التفاوت في النمو بين الشمال والجنوب", done: true, resources: { video: false, pdf: "docs/geography/north-south-summary.pdf", exercises: 2, maps: 1 } },
            { id: "geo-general-3", type: "خرائط", title: "خريطة مؤشرات التنمية البشرية في العالم", done: false, resources: { video: false, pdf: "docs/geography/hdi-map.pdf", exercises: 1, maps: 2 } },
            { id: "geo-general-4", type: "تمارين", title: "استثمار جدول إحصائي حول التنمية", done: false, resources: { video: true, pdf: "docs/geography/stat-table.pdf", exercises: 4, maps: 0 } },
            { id: "geo-general-5", type: "فروض", title: "فرض تجريبي: التنمية والتفاوتات المجالية", done: false, resources: { video: false, pdf: "docs/geography/development-test.pdf", exercises: 1, maps: 1 } }
          ],
          quizDone: true,
          difficulty: "medium",
          weakTags: ["التنمية", "الخريطة", "المؤشرات"]
        },
        {
          id: "geo-morocco",
          title: "المغرب: المجال والمجتمع",
          titleAr: "المغرب: المجال والمجتمع",
          summary: "المجال المغربي، السكان، التحولات الاقتصادية، وإعداد التراب.",
          lessons: [
            { id: "geo-morocco-1", type: "دروس", title: "المجال المغربي: الموارد الطبيعية والبشرية", done: true, resources: { video: true, pdf: "docs/geography/morocco-resources.pdf", exercises: 2, maps: 2 } },
            { id: "geo-morocco-2", type: "ملخصات", title: "السكان بالمغرب: الدينامية والتوزيع", done: false, resources: { video: true, pdf: "docs/geography/morocco-population.pdf", exercises: 3, maps: 1 } },
            { id: "geo-morocco-3", type: "خرائط", title: "خريطة المجال الفلاحي والصناعي بالمغرب", done: false, resources: { video: false, pdf: "docs/geography/morocco-economic-map.pdf", exercises: 2, maps: 3 } },
            { id: "geo-morocco-4", type: "تمارين", title: "تحليل وثائق حول التمدين والهجرة الداخلية", done: false, resources: { video: false, pdf: "docs/geography/urbanization-exercises.pdf", exercises: 4, maps: 1 } },
            { id: "geo-morocco-5", type: "فروض", title: "فرض في المغرب: المجال والمجتمع", done: false, resources: { video: false, pdf: "docs/geography/morocco-exam.pdf", exercises: 1, maps: 1 } }
          ],
          quizDone: false,
          difficulty: "hard",
          weakTags: ["السكان", "التمدين", "الهجرة"]
        },
        {
          id: "geo-globalization",
          title: "العولمة",
          titleAr: "العولمة",
          summary: "مفهوم العولمة، الفاعلون، المجالات، وآثارها على العالم والمغرب.",
          lessons: [
            { id: "geo-globalization-1", type: "دروس", title: "العولمة: المفهوم، الآليات، والفاعلون", done: false, resources: { video: true, pdf: "docs/geography/globalization.pdf", exercises: 3, maps: 1 } },
            { id: "geo-globalization-2", type: "ملخصات", title: "تنظيم المجال العالمي في إطار العولمة", done: false, resources: { video: false, pdf: "docs/geography/world-space-summary.pdf", exercises: 2, maps: 2 } },
            { id: "geo-globalization-3", type: "خرائط", title: "خريطة التدفقات التجارية والمالية العالمية", done: false, resources: { video: false, pdf: "docs/geography/global-flows-map.pdf", exercises: 1, maps: 2 } },
            { id: "geo-globalization-4", type: "تمارين", title: "تحليل نص جغرافي حول آثار العولمة", done: false, resources: { video: true, pdf: "docs/geography/globalization-text.pdf", exercises: 3, maps: 0 } },
            { id: "geo-globalization-5", type: "فروض", title: "فرض تجريبي: العولمة وتنظيم المجال", done: false, resources: { video: false, pdf: "docs/geography/globalization-test.pdf", exercises: 1, maps: 1 } }
          ],
          quizDone: false,
          difficulty: "hard",
          weakTags: ["العولمة", "الفاعلون", "التدفقات"]
        }
      ]
    },

    arabic: {
      id: "arabic",
      name: "اللغة العربية",
      nameFr: "Langue Arabe",
      color: "#f97316",
      icon: "📖",
      progress: 46,
      chapters: [
        {
          id: "ar-revival-self",
          title: "المجزوءة الأولى: الشعر العربي الحديث",
          titleAr: "إحياء النموذج وسؤال الذات",
          summary: "من بعث القصيدة العربية إلى التعبير الرومانسي عن الذات.",
          lessons: [
            { id: "ar-revival-self-1", type: "نص نظري", title: "خطاب إحياء النموذج: الخصائص والسياق", done: true, resources: { video: true, pdf: "docs/arabic/revival-theory.pdf", exercises: 2, quiz: true } },
            { id: "ar-revival-self-2", type: "نص شعري", title: "تحليل قصيدة إحيائية وفق خطوات الامتحان", done: true, resources: { video: true, pdf: "docs/arabic/revival-poem.pdf", exercises: 3, quiz: true } },
            { id: "ar-revival-self-3", type: "درس لغوي", title: "الصورة الشعرية في القصيدة الإحيائية والرومانسية", done: false, resources: { video: false, pdf: "docs/arabic/poetic-image.pdf", exercises: 4, quiz: true } },
            { id: "ar-revival-self-4", type: "التعبير والإنشاء", title: "مهارة تحليل نص شعري: المقدمة والعرض والخاتمة", done: false, resources: { video: true, pdf: "docs/arabic/poetry-method.pdf", exercises: 2, quiz: true } }
          ],
          quizDone: true,
          difficulty: "medium",
          weakTags: ["الصورة الشعرية", "إحياء النموذج", "سؤال الذات"]
        },
        {
          id: "ar-structure-vision",
          title: "المجزوءة الثانية: الشعر العربي الحديث",
          titleAr: "تكسير البنية وتجديد الرؤيا",
          summary: "تحولات القصيدة الحديثة: الإيقاع، الرمز، الرؤيا، والأسطورة.",
          lessons: [
            { id: "ar-structure-vision-1", type: "نص نظري", title: "تكسير البنية: مفهوم التجديد الشعري", done: false, resources: { video: true, pdf: "docs/arabic/structure-theory.pdf", exercises: 2, quiz: true } },
            { id: "ar-structure-vision-2", type: "نص شعري", title: "قراءة قصيدة حديثة: الرمز والأسطورة", done: false, resources: { video: true, pdf: "docs/arabic/vision-poem.pdf", exercises: 3, quiz: true } },
            { id: "ar-structure-vision-3", type: "درس لغوي", title: "التكرار والتوازي في الشعر الحديث", done: false, resources: { video: false, pdf: "docs/arabic/repetition-parallelism.pdf", exercises: 4, quiz: true } },
            { id: "ar-structure-vision-4", type: "التعبير والإنشاء", title: "بناء فرض تحليلي حول تكسير البنية", done: false, resources: { video: false, pdf: "docs/arabic/structure-writing.pdf", exercises: 2, quiz: true } }
          ],
          quizDone: false,
          difficulty: "hard",
          weakTags: ["التكرار", "التوازي", "الرمز", "الأسطورة"]
        },
        {
          id: "ar-modern-forms",
          title: "المجزوءة الثالثة: أشكال شعرية حديثة",
          titleAr: "القصة والمسرحية",
          summary: "مكونات القصة والمسرحية، الرؤية السردية، والحوار والصراع.",
          lessons: [
            { id: "ar-modern-forms-1", type: "نص نظري", title: "القصة القصيرة: المكونات والخصائص", done: true, resources: { video: true, pdf: "docs/arabic/story-theory.pdf", exercises: 2, quiz: true } },
            { id: "ar-modern-forms-2", type: "نص شعري", title: "نص قصصي: الشخصية والحدث والفضاء", done: false, resources: { video: false, pdf: "docs/arabic/story-text.pdf", exercises: 3, quiz: true } },
            { id: "ar-modern-forms-3", type: "درس لغوي", title: "الحوار والوصف والسرد في النص القصصي والمسرحي", done: false, resources: { video: true, pdf: "docs/arabic/dialogue-description.pdf", exercises: 4, quiz: true } },
            { id: "ar-modern-forms-4", type: "التعبير والإنشاء", title: "مهارة تحليل نص قصصي أو مسرحي", done: false, resources: { video: false, pdf: "docs/arabic/story-writing.pdf", exercises: 2, quiz: true } }
          ],
          quizDone: false,
          difficulty: "medium",
          weakTags: ["القصة", "المسرحية", "السرد", "الحوار"]
        },
        {
          id: "ar-critical-methods",
          title: "المجزوءة الرابعة: مناهج نقدية حديثة",
          titleAr: "المنهج الاجتماعي والبنيوي",
          summary: "النقد الحديث بين ربط النص بالمجتمع وتحليل بنيته الداخلية.",
          lessons: [
            { id: "ar-critical-methods-1", type: "نص نظري", title: "المنهج الاجتماعي: المفهوم والأدوات", done: false, resources: { video: true, pdf: "docs/arabic/social-method.pdf", exercises: 2, quiz: true } },
            { id: "ar-critical-methods-2", type: "نص شعري", title: "تطبيق المنهج الاجتماعي على نص أدبي", done: false, resources: { video: false, pdf: "docs/arabic/social-application.pdf", exercises: 3, quiz: true } },
            { id: "ar-critical-methods-3", type: "درس لغوي", title: "المنهج البنيوي: البنية، العلاقات، والمستويات", done: false, resources: { video: true, pdf: "docs/arabic/structural-method.pdf", exercises: 4, quiz: true } },
            { id: "ar-critical-methods-4", type: "التعبير والإنشاء", title: "المقارنة بين المنهج الاجتماعي والبنيوي", done: false, resources: { video: false, pdf: "docs/arabic/critical-writing.pdf", exercises: 2, quiz: true } }
          ],
          quizDone: false,
          difficulty: "hard",
          weakTags: ["المنهج الاجتماعي", "المنهج البنيوي", "المصطلحات النقدية"]
        }
      ]
    }
  },

  quizzes: {
    "ar-revival-self": {
      title: "إحياء النموذج وسؤال الذات",
      lessonFocus: "الصورة الشعرية",
      questions: [
        { id: "q1", type: "mcq", text: "ما السمة الأبرز في خطاب إحياء النموذج؟", options: ["تحطيم الوزن نهائيا", "محاكاة القصيدة العربية القديمة", "اعتماد الحوار المسرحي", "إلغاء الصورة الشعرية"], correct: 1, explanation: "خطاب إحياء النموذج يستلهم القصيدة القديمة في البناء واللغة والأغراض مع نفس إصلاحي أو وطني." },
        { id: "q2", type: "mcq", text: "يرتبط سؤال الذات غالبا ب:", options: ["النزعة الرومانسية والتعبير عن الوجدان", "التحليل البنيوي فقط", "خرائط المجال العالمي", "المقالة الحجاجية"], correct: 0, explanation: "سؤال الذات يجعل التجربة الوجدانية والطبيعة والخيال مركزا للقصيدة." },
        { id: "q3", type: "mcq", text: "الصورة الشعرية في النص الشعري تساعد على:", options: ["شرح الأرقام الإحصائية", "تجسيد المعنى وإثارة الإيحاء", "حذف العاطفة", "ترتيب المحاور الجغرافية"], correct: 1, explanation: "الصورة الشعرية تنقل المعنى من التقرير إلى الإيحاء عبر التشبيه والاستعارة والرمز." },
        { id: "q4", type: "mcq", text: "في مقدمة تحليل نص شعري يجب الإشارة إلى:", options: ["حكم نهائي فقط", "السياق وصاحب النص والإشكال", "الجواب الصحيح في الاختبار", "خريطة العالم"], correct: 1, explanation: "المقدمة الجيدة تؤطر النص وتطرح فرضية القراءة أو الإشكال." }
      ]
    },
    "ar-structure-vision": {
      title: "تكسير البنية وتجديد الرؤيا",
      lessonFocus: "التكرار والتوازي",
      questions: [
        { id: "q1", type: "mcq", text: "يقصد بتكسير البنية في الشعر الحديث:", options: ["الالتزام الصارم بعمود الشعر", "تجديد الإيقاع والبناء والصورة", "كتابة النص نثرا فقط", "إلغاء المعنى"], correct: 1, explanation: "تكسير البنية يعني التحرر النسبي من النموذج القديم وتجديد الشكل والإيقاع والرؤية." },
        { id: "q2", type: "mcq", text: "ما وظيفة التكرار في قصيدة حديثة؟", options: ["ملء الفراغ فقط", "تأكيد الدلالة وبناء الإيقاع الداخلي", "حذف الصورة الشعرية", "تحديد التضاريس"], correct: 1, explanation: "التكرار يخلق إيقاعا ويبرز المعنى أو الحالة النفسية." },
        { id: "q3", type: "mcq", text: "تجديد الرؤيا يرتبط غالبا ب:", options: ["الرمز والأسطورة والأسئلة الإنسانية", "حفظ التعاريف فقط", "النعت والحال", "المبيان الدائري"], correct: 0, explanation: "الرؤيا الحديثة تتجاوز الوصف المباشر إلى رموز وأساطير وأسئلة وجودية." },
        { id: "q4", type: "mcq", text: "التوازي هو:", options: ["تشابه في البنية التركيبية أو الإيقاعية", "مرادف للخطأ الإملائي", "نوع من الخرائط", "حذف الروابط"], correct: 0, explanation: "التوازي يحقق انتظاما لغويا وإيقاعيا ويقوي التماسك." }
      ]
    },
    "ar-modern-forms": {
      title: "القصة والمسرحية",
      lessonFocus: "السرد والحوار",
      questions: [
        { id: "q1", type: "mcq", text: "من مكونات القصة القصيرة:", options: ["الشخصيات والحدث والفضاء", "المناخ والتضاريس", "البحر الطويل فقط", "المؤشر الصناعي"], correct: 0, explanation: "القصة تبنى على حدث وشخصيات وزمان ومكان ورؤية سردية." },
        { id: "q2", type: "mcq", text: "الحوار في المسرحية يساهم في:", options: ["تجميد الصراع", "كشف الشخصيات وتطوير الحدث", "حذف العقدة", "تعويض الخريطة"], correct: 1, explanation: "الحوار المسرحي يكشف المواقف ويطور الصراع الدرامي." },
        { id: "q3", type: "mcq", text: "الرؤية السردية تعني:", options: ["موقع السارد من الأحداث", "نوع الخط على الخريطة", "عدد أبيات القصيدة", "علامة الإعراب"], correct: 0, explanation: "الرؤية السردية تحدد من يرى ومن يحكي: من الخلف، مع، أو من الخارج." }
      ]
    },
    "ar-critical-methods": {
      title: "المنهج الاجتماعي والبنيوي",
      lessonFocus: "المصطلحات النقدية",
      questions: [
        { id: "q1", type: "mcq", text: "يربط المنهج الاجتماعي الأدب ب:", options: ["البنية الداخلية وحدها", "السياق الاجتماعي والتاريخي", "التضاريس", "الوزن فقط"], correct: 1, explanation: "المنهج الاجتماعي ينظر إلى علاقة النص بالمجتمع والصراع والقيم والواقع." },
        { id: "q2", type: "mcq", text: "يركز المنهج البنيوي على:", options: ["العلاقات الداخلية داخل النص", "حياة الكاتب فقط", "حفظ الأمثلة", "التوزيع السكاني"], correct: 0, explanation: "البنيوية تدرس النص كنظام من العلاقات والمستويات." },
        { id: "q3", type: "mcq", text: "أفضل مقارنة بين المنهجين هي:", options: ["الأول خارجي السياق والثاني داخلي البنية", "كلاهما خرائط", "كلاهما يلغي النص", "لا فرق بينهما"], correct: 0, explanation: "المنهج الاجتماعي يستحضر السياق، والبنيوي يحلل بنية النص الداخلية." }
      ]
    },
    "geo-general": {
      title: "الجغرافيا العامة",
      lessonFocus: "التنمية والمؤشرات",
      questions: [
        { id: "q1", type: "mcq", text: "يقاس مؤشر التنمية البشرية عادة اعتمادا على:", options: ["الصحة والتعليم والدخل", "المناخ فقط", "عدد المدن فقط", "المساحة فقط"], correct: 0, explanation: "يركب مؤشر التنمية البشرية من أبعاد الصحة والتعليم ومستوى العيش." },
        { id: "q2", type: "mcq", text: "التفاوت بين الشمال والجنوب يعني:", options: ["اختلافات في مستوى التنمية", "اختلاف اللغة فقط", "تساوي الموارد", "نهاية العولمة"], correct: 0, explanation: "الشمال والجنوب تعبير عن تفاوتات اقتصادية واجتماعية ومجالية." },
        { id: "q3", type: "mcq", text: "عند تحليل خريطة جغرافية نبدأ ب:", options: ["قراءة العنوان والمفتاح والمقياس", "كتابة الخاتمة مباشرة", "حفظ الألوان", "إلغاء المعطيات"], correct: 0, explanation: "العنوان والمفتاح والمقياس يحددون موضوع الخريطة وطريقة قراءة رموزها." }
      ]
    },
    "geo-morocco": {
      title: "المغرب: المجال والمجتمع",
      lessonFocus: "السكان والتمدين",
      questions: [
        { id: "q1", type: "mcq", text: "من مظاهر دينامية السكان بالمغرب:", options: ["التمدين والهجرة الداخلية", "انعدام المدن", "توقف النمو السكاني", "غياب التفاوتات"], correct: 0, explanation: "يعرف المغرب تحولات ديمغرافية ومجالية منها التمدين والهجرة وتفاوت الكثافات." },
        { id: "q2", type: "mcq", text: "إعداد التراب الوطني يهدف إلى:", options: ["تقليص التفاوتات المجالية", "زيادة الهجرة القروية فقط", "إلغاء المدن", "حذف الموارد"], correct: 0, explanation: "إعداد التراب يسعى إلى تنظيم المجال وتحقيق تنمية متوازنة." },
        { id: "q3", type: "mcq", text: "تتركز الكثافة السكانية غالبا في:", options: ["المحاور الساحلية والسهول", "الجبال فقط", "الصحراء فقط", "كل المناطق بالتساوي"], correct: 0, explanation: "تجذب السهول والسواحل السكان بسبب الأنشطة والموارد والبنيات." }
      ]
    },
    "geo-globalization": {
      title: "العولمة",
      lessonFocus: "الفاعلون والتدفقات",
      questions: [
        { id: "q1", type: "mcq", text: "من فاعلي العولمة:", options: ["الشركات متعددة الجنسيات", "القبيلة فقط", "القافية", "الفاعل النحوي"], correct: 0, explanation: "الشركات متعددة الجنسيات والمؤسسات المالية والدول والمنظمات من أبرز الفاعلين." },
        { id: "q2", type: "mcq", text: "تعني التدفقات العالمية:", options: ["حركة السلع والرساميل والمعلومات", "حفظ النصوص", "توزيع المطر فقط", "إعراب الجملة"], correct: 0, explanation: "العولمة تقوم على كثافة التدفقات الاقتصادية والمالية والمعلوماتية والبشرية." },
        { id: "q3", type: "mcq", text: "من آثار العولمة:", options: ["تزايد الترابط والتنافس", "اختفاء التجارة", "توقف التكنولوجيا", "انعدام الفاعلين"], correct: 0, explanation: "العولمة تزيد الترابط بين المجالات لكنها تخلق أيضا منافسة وتفاوتات." }
      ]
    }
  },

  bacExams: [
    {
      id: "bac-arabic-poetry",
      subject: "arabic",
      title: "محاكاة BAC: تحليل نص شعري",
      durationMinutes: 20,
      prompt: "اقرئي المقتطف الشعري ثم أجيبي عن أسئلة الفهم والتحليل والتركيب.",
      questions: [
        "حددي القضية الشعرية المطروحة في النص.",
        "استخرجي صورتين شعريتين وبيّني وظيفتهما.",
        "حللي مظاهر التكرار أو التوازي في بناء الإيقاع.",
        "ركبي خلاصة تبين علاقة النص بتجديد الشعر العربي الحديث."
      ]
    },
    {
      id: "bac-geo-map",
      subject: "geo",
      title: "محاكاة BAC: تحليل وثيقة جغرافية",
      durationMinutes: 15,
      prompt: "حللي خريطة أو جدولا حول العولمة وتنظيم المجال العالمي.",
      questions: [
        "قدمي الوثيقة: النوع، الموضوع، المصدر، والمجال.",
        "استخرجي معطيين أساسيين من الوثيقة.",
        "فسري أسباب التفاوت أو التدفقات المعروضة.",
        "اكتبي خلاصة جغرافية مركزة."
      ]
    }
  ],

  dailyMissions: [
    { id: "m1", text: "مراجعة درس عربي", textAr: "راجعي: الصورة الشعرية في القصيدة الإحيائية والرومانسية", subject: "arabic", targetLesson: "ar-revival-self-3", xp: 30, done: false },
    { id: "m2", text: "إنجاز تمرين جغرافيا", textAr: "حللي خريطة حول مؤشرات التنمية البشرية", subject: "geo", targetLesson: "geo-general-3", xp: 25, done: true },
    { id: "m3", text: "اجتياز اختبار", textAr: "اختبار سريع: تكسير البنية وتجديد الرؤيا", subject: "arabic", targetLesson: "ar-structure-vision-3", xp: 40, done: false },
    { id: "m4", text: "محاكاة BAC قصيرة", textAr: "تدربي 15 دقيقة على تحليل وثيقة جغرافية", subject: "geo", targetLesson: "geo-globalization-4", xp: 45, done: false }
  ],

  history: [
    { lessonId: "ar-revival-self-3", score: 45, mistakes: ["الصورة الشعرية", "الاستعارة"] },
    { lessonId: "ar-structure-vision-3", score: 50, mistakes: ["التكرار", "التوازي"] },
    { lessonId: "geo-morocco-2", score: 55, mistakes: ["السكان", "التمدين"] }
  ],

  weeklyProgress: [
    { day: "Lun", xp: 80 },
    { day: "Mar", xp: 120 },
    { day: "Mer", xp: 60 },
    { day: "Jeu", xp: 200 },
    { day: "Ven", xp: 90 },
    { day: "Sam", xp: 150 },
    { day: "Dim", xp: 0 }
  ],

  levels: [
    { level: 1, name: "Débutante", nameAr: "مبتدئة", minXp: 0 },
    { level: 2, name: "Apprenante", nameAr: "متعلمة", minXp: 500 },
    { level: 3, name: "Studieuse", nameAr: "مجتهدة", minXp: 1000 },
    { level: 4, name: "Avancée", nameAr: "متقدمة", minXp: 2000 },
    { level: 5, name: "Experte", nameAr: "خبيرة", minXp: 3500 },
    { level: 6, name: "BAC Ready", nameAr: "جاهزة للباك", minXp: 5000 }
  ]
};
