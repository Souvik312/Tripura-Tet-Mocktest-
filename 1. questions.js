/*
 * Tripura TET Mocktest — Original Demonstration Question Bank
 * IMPORTANT: All 20 questions below are original demonstration questions
 * created for practice only. They are NOT official TRBT questions.
 */

const SUBJECT_CATEGORIES = [
  {
    id: "cdp",
    name: "Child Development & Pedagogy",
    shortCode: "CDP",
    description: "Child growth, learning theories, inclusive education, and classroom pedagogy."
  },
  {
    id: "bengali",
    name: "Bengali",
    shortCode: "BN",
    description: "বাংলা ব্যাকরণ, ভাষা বোধগম্যতা ও ভাষা শিক্ষণ পদ্ধতি।"
  },
  {
    id: "english",
    name: "English",
    shortCode: "EN",
    description: "Grammar, vocabulary, reading basics, and English language pedagogy."
  },
  {
    id: "mathematics",
    name: "Mathematics",
    shortCode: "MT",
    description: "Number sense, arithmetic, geometry, measurement, and math pedagogy."
  },
  {
    id: "evs",
    name: "Environmental Studies",
    shortCode: "EVS",
    description: "Nature, family, health, environment, and Tripura-focused general awareness."
  },
  {
    id: "mock",
    name: "Mock Tests",
    shortCode: "20Q",
    description: "Full 20-question Paper I demonstration mock test with timer and explanations."
  }
];

const DEMO_QUESTIONS = [
  // Child Development & Pedagogy (4 questions)
  {
    id: 1,
    categoryId: "cdp",
    category: "Child Development & Pedagogy",
    question: "Which stage of Jean Piaget's cognitive development theory is typically associated with primary school children aged 7 to 11 years?",
    options: [
      "Sensorimotor stage",
      "Preoperational stage",
      "Concrete operational stage",
      "Formal operational stage"
    ],
    answerIndex: 2,
    explanation: "In Piaget's theory, children aged roughly 7 to 11 years are in the concrete operational stage, where they begin to think logically about concrete objects and events."
  },
  {
    id: 2,
    categoryId: "cdp",
    category: "Child Development & Pedagogy",
    question: "What does Vygotsky's term 'Zone of Proximal Development (ZPD)' refer to?",
    options: [
      "Skills a child has completely forgotten",
      "The gap between what a child can do alone and what they can do with guidance",
      "The maximum physical height a child can reach",
      "A fixed score on a standardized intelligence test"
    ],
    answerIndex: 1,
    explanation: "ZPD represents the difference between a learner's independent ability and what the learner can achieve with scaffolding from a teacher or more capable peer."
  },
  {
    id: 3,
    categoryId: "cdp",
    category: "Child Development & Pedagogy",
    question: "In an inclusive classroom, a primary teacher should mainly aim to:",
    options: [
      "Teach only the fastest learners",
      "Separate slow learners into another room permanently",
      "Adapt teaching methods to meet the diverse needs of all learners",
      "Focus strictly on memorizing textbook answers"
    ],
    answerIndex: 2,
    explanation: "Inclusive education encourages teachers to use flexible strategies and support so that every child learns together meaningfully."
  },
  {
    id: 4,
    categoryId: "cdp",
    category: "Child Development & Pedagogy",
    question: "Which of the following is an example of intrinsic motivation?",
    options: [
      "Reading a storybook purely out of curiosity and joy",
      "Doing homework only to avoid punishment",
      "Studying only to win a cash prize",
      "Finishing classwork quickly to get a sticker"
    ],
    answerIndex: 0,
    explanation: "Intrinsic motivation comes from internal interest, curiosity, or enjoyment rather than external rewards or fear of punishment."
  },

  // Bengali (4 questions)
  {
    id: 5,
    categoryId: "bengali",
    category: "Bengali",
    question: "'বিদ্যালয়' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    options: [
      "বিদ্যা + অলয়",
      "বিদ্যা + আলয়",
      "বিদ্য + আলয়",
      "বিদ্যঃ + আলয়"
    ],
    answerIndex: 1,
    explanation: "'বিদ্যালয়' শব্দের সঠিক সন্ধিবিচ্ছেদ হলো 'বিদ্যা + আলয়' (আ + আ = আ)।"
  },
  {
    id: 6,
    categoryId: "bengali",
    category: "Bengali",
    question: "নিচের কোন শব্দটি 'সূর্য' শব্দের সমার্থক নয়?",
    options: [
      "রবি",
      "ভাস্কর",
      "শশী",
      "দিবাকর"
    ],
    answerIndex: 2,
    explanation: "'শশী' শব্দের অর্থ চাঁদ; বাকি তিনটি (রবি, ভাস্কর, দিবাকর) সূর্যের সমার্থক শব্দ।"
  },
  {
    id: 7,
    categoryId: "bengali",
    category: "Bengali",
    question: "'আগমন' শব্দের বিপরীত শব্দ কোনটি?",
    options: [
      "প্রস্থান",
      "সমাগম",
      "অভিযান",
      "উত্তরণ"
    ],
    answerIndex: 0,
    explanation: "'আগমন' শব্দের অর্থ আসা এবং এর বিপরীত শব্দ হলো 'প্রস্থান' (চলে যাওয়া)।"
  },
  {
    id: 8,
    categoryId: "bengali",
    category: "Bengali",
    question: "প্রাথমিক স্তরে মাতৃভাষা শিক্ষাদানের ক্ষেত্রে সবচেয়ে কার্যকর পদ্ধতি কোনটি?",
    options: [
      "কেবল ব্যাকরণের সূত্র মুখস্থ করানো",
      "ছবি, গল্প ও কথোপকথনের মাধ্যমে ভাষার স্বাভাবিক ব্যবহার শেখানো",
      "শিশুদের কথা বলা সম্পূর্ণ বন্ধ রাখা",
      "প্রথম দিন থেকেই দীর্ঘ রচনা লিখতে দেওয়া"
    ],
    answerIndex: 1,
    explanation: "গল্প, ছবি ও কথোপকথনের মাধ্যমে শিশুরা আনন্দের সাথে স্বাভাবিকভাবে ভাষা শিখতে পারে।"
  },

  // English (4 questions)
  {
    id: 9,
    categoryId: "english",
    category: "English",
    question: "Choose the correct verb form: 'Neither Riya nor her friends ___ present yesterday.'",
    options: [
      "was",
      "were",
      "is",
      "has"
    ],
    answerIndex: 1,
    explanation: "With 'neither...nor', the verb agrees with the nearer subject ('her friends', which is plural) and the time word 'yesterday' requires the past tense 'were'."
  },
  {
    id: 10,
    categoryId: "english",
    category: "English",
    question: "Which word is a synonym of 'courageous'?",
    options: [
      "Timid",
      "Careless",
      "Brave",
      "Silent"
    ],
    answerIndex: 2,
    explanation: "'Courageous' means showing courage or fearlessness, so 'brave' is its closest synonym."
  },
  {
    id: 11,
    categoryId: "english",
    category: "English",
    question: "Select the correctly spelled word:",
    options: [
      "Enviroment",
      "Environment",
      "Envirnoment",
      "Enviranment"
    ],
    answerIndex: 1,
    explanation: "The correct spelling is 'Environment'."
  },
  {
    id: 12,
    categoryId: "english",
    category: "English",
    question: "When teaching English vocabulary to young learners, which approach is usually most effective?",
    options: [
      "Using real objects, pictures, and actions in context",
      "Asking students to copy a dictionary page ten times",
      "Reading only long grammar rules aloud",
      "Testing spelling before introducing meaning"
    ],
    answerIndex: 0,
    explanation: "Visual aids, gestures, and meaningful context help young learners connect new English words directly to concepts."
  },

  // Mathematics (4 questions)
  {
    id: 13,
    categoryId: "mathematics",
    category: "Mathematics",
    question: "What is the place value of 7 in the number 5,742?",
    options: [
      "7",
      "70",
      "700",
      "7,000"
    ],
    answerIndex: 2,
    explanation: "In 5,742, the digit 7 is in the hundreds place, so its place value is 7 × 100 = 700."
  },
  {
    id: 14,
    categoryId: "mathematics",
    category: "Mathematics",
    question: "The perimeter of a rectangle with length 12 cm and breadth 8 cm is:",
    options: [
      "20 cm",
      "40 cm",
      "48 cm",
      "96 cm"
    ],
    answerIndex: 1,
    explanation: "Perimeter of a rectangle = 2 × (length + breadth) = 2 × (12 + 8) = 2 × 20 = 40 cm."
  },
  {
    id: 15,
    categoryId: "mathematics",
    category: "Mathematics",
    question: "Which of the following is the smallest prime number?",
    options: [
      "0",
      "1",
      "2",
      "3"
    ],
    answerIndex: 2,
    explanation: "A prime number has exactly two distinct positive factors (1 and itself). Therefore, 2 is the smallest prime number."
  },
  {
    id: 16,
    categoryId: "mathematics",
    category: "Mathematics",
    question: "If 3 notebooks cost ₹45, what is the cost of 7 similar notebooks?",
    options: [
      "₹90",
      "₹100",
      "₹105",
      "₹120"
    ],
    answerIndex: 2,
    explanation: "Cost of 1 notebook = ₹45 ÷ 3 = ₹15. Cost of 7 notebooks = ₹15 × 7 = ₹105."
  },

  // Environmental Studies (4 questions)
  {
    id: 17,
    categoryId: "evs",
    category: "Environmental Studies",
    question: "Which river is the longest river flowing through Tripura?",
    options: [
      "Gumti",
      "Khowai",
      "Manu",
      "Haora"
    ],
    answerIndex: 0,
    explanation: "The Gumti River is the longest river in Tripura, flowing westward through the state."
  },
  {
    id: 18,
    categoryId: "evs",
    category: "Environmental Studies",
    question: "Which gas do green plants absorb from the air during photosynthesis?",
    options: [
      "Oxygen",
      "Nitrogen",
      "Carbon dioxide",
      "Argon"
    ],
    answerIndex: 2,
    explanation: "Green plants absorb carbon dioxide and use sunlight and water to produce food and release oxygen during photosynthesis."
  },
  {
    id: 19,
    categoryId: "evs",
    category: "Environmental Studies",
    question: "Which vitamin is primarily synthesized in the human skin when exposed to sunlight?",
    options: [
      "Vitamin A",
      "Vitamin B12",
      "Vitamin C",
      "Vitamin D"
    ],
    answerIndex: 3,
    explanation: "Sunlight triggers the synthesis of Vitamin D in the skin, which is essential for healthy bones."
  },
  {
    id: 20,
    categoryId: "evs",
    category: "Environmental Studies",
    question: "Which of the following practices best helps reduce plastic pollution at home?",
    options: [
      "Burning plastic wrappers in the backyard",
      "Carrying reusable cloth bags for shopping",
      "Throwing plastic bottles into drains",
      "Using single-use plastic cups every day"
    ],
    answerIndex: 1,
    explanation: "Using reusable cloth bags reduces the demand for single-use plastics and prevents environmental pollution."
  }
];
