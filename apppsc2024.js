// APPSCCE Prelims 2024 Paper I (GS), Set A.
// Question text and A-D option order transcribed from the official booklet and cross-checked against user-provided page screenshots.
// answer is the Commission's final Set A answer-key letter; explanations are added separately after verification.
const APPSCCE_2024_QUESTIONS = [
  {
    "n": 1,
    "subject": "Environment",
    "q": "International Day for the preservation of ozone layer is observed on",
    "options": [
      "14th September",
      "26th September",
      "10th September",
      "16th September"
    ],
    "answer": "D"
  },
  {
    "n": 2,
    "subject": "Polity",
    "q": "When did the Constituent Assembly enact and adopt the Constitution of India?",
    "options": [
      "13th December, 1946",
      "15th August, 1947",
      "26th November, 1949",
      "26th January, 1950"
    ],
    "answer": "C"
  },
  {
    "n": 3,
    "subject": "Polity",
    "q": "Which of the following provisions is not covered under 'Special provision with respect to the State of Nagaland' as per Article 371A of the Constitution of India?",
    "options": [
      "Religious or social practices of the Nagas",
      "Naga customary law and procedure",
      "Border management with the neighboring States",
      "Ownership and transfer of land and resources"
    ],
    "answer": "C"
  },
  {
    "n": 4,
    "subject": "Polity",
    "q": "Which of the following is not listed in the Twelfth Schedule of the Constitution of India?",
    "options": [
      "Fire services",
      "Urban forestry, protection of the environment and promotion of ecological aspects",
      "Safeguarding the interests of weaker sections of society, including the handicapped and mentally retarded",
      "Urban police system, controlling the drugs and narcotics and safeguarding the interests of the youths"
    ],
    "answer": "D"
  },
  {
    "n": 5,
    "subject": "History",
    "q": "Which of the following was not initiated by M. K. Gandhi?",
    "options": [
      "Harijan",
      "The Bengal Gazette",
      "Young India",
      "The Indian Opinion"
    ],
    "answer": "B"
  },
  {
    "n": 6,
    "subject": "History",
    "q": "Arrange the following classical languages chronologically as per the years of their 'classical status': (i) Sanskrit (ii) Kannada (iii) Tamil (iv) Malayalam",
    "options": [
      "(i), (ii), (iii), (iv)",
      "(iii), (i), (ii), (iv)",
      "(iii), (i), (iv), (ii)",
      "(i), (ii), (iv), (iii)"
    ],
    "answer": "B"
  },
  {
    "n": 7,
    "subject": "Polity",
    "q": "The term 'Black Coat Syndrome', recently seen in news, is related to",
    "options": [
      "the stress levels among ordinary citizens due to culture of adjournments in courts",
      "rise in tension level in hospitals",
      "apprehensions related to bureaucracy",
      "a kind of mental illness"
    ],
    "answer": "A"
  },
  {
    "n": 8,
    "subject": "Current Affairs",
    "q": "Consider the following statements regarding Agartala-Akhaura Rail Link: (i) It is a rail link connecting Northeast India with Bangladesh. (ii) It was inaugurated in 2017 by Prime Minister Narendra Modi and Bangladesh PM Sheikh Hasina. (iii) The project will promote tourism, trade and people to people exchanges. (iv) Bhutan and Nepal are also a part of the project. Which of the above statements is/are correct?",
    "options": [
      "(i) only",
      "(i) and (iii) only",
      "(i), (ii) and (iii) only",
      "All of the above"
    ],
    "answer": "B"
  },
  {
    "n": 9,
    "subject": "Polity",
    "q": "Who was the Chairman of the High-level Committee on Simultaneous Elections (One Nation-One Election) constituted in 2023?",
    "options": [
      "Jagdeep Dhankhar",
      "Pranab Mukherjee",
      "Ram Nath Kovind",
      "Venkaiah Naidu"
    ],
    "answer": "C"
  },
  {
    "n": 10,
    "subject": "Geography",
    "q": "Arrange the countries chronologically as per their rank in Human Development Index 2024: (i) India (ii) Sri Lanka (iii) China (iv) Bangladesh (v) Bhutan",
    "options": [
      "(i), (ii), (iii), (iv), (v)",
      "(iii), (ii), (v), (iv), (i)",
      "(iii), (i), (ii), (v), (iv)",
      "(ii), (iii), (i), (v), (iv)"
    ],
    "answer": "B"
  },
  {
    "n": 11,
    "subject": "Polity",
    "q": "Sikkim became an Associate State of the Indian Union through",
    "options": [
      "the Constitution (7th Amendment) Act, 1956",
      "the Constitution (36th Amendment) Act, 1975",
      "the Constitution (35th Amendment) Act, 1974",
      "the Constitution (39th Amendment) Act, 1978"
    ],
    "answer": "C"
  },
  {
    "n": 12,
    "subject": "Economy",
    "q": "Which of the following is not a report published by World Economic Forum?",
    "options": [
      "Energy Transition Report",
      "Global Gender Gap Report",
      "Global Travel Tourism Report",
      "Human Development Index Report"
    ],
    "answer": "D"
  },
  {
    "n": 13,
    "subject": "Environment",
    "q": "What was the theme of the 'World Environment Day' 2024?",
    "options": [
      "Only one earth",
      "Beat plastic pollution",
      "Time for nature",
      "Land restoration, desertification and drought resilience"
    ],
    "answer": "D"
  },
  {
    "n": 14,
    "subject": "Polity",
    "q": "Arrange the following 'Presidents of USA' chronologically: (i) Ronald Reagan (ii) Bill Clinton (iii) George H. W. Bush (iv) George W. Bush",
    "options": [
      "(i), (iii), (iv), (ii)",
      "(i), (iv), (ii), (iii)",
      "(i), (ii), (iii), (iv)",
      "(i), (iii), (ii), (iv)"
    ],
    "answer": "D"
  },
  {
    "n": 15,
    "subject": "History",
    "q": "Who among the following was not a part of 'Lal-Bal-Pal' indicating the 'extremist' faction of the Indian National Congress in the early 20th century?",
    "options": [
      "Lala Hardayal",
      "Lala Lajpat Rai",
      "Bal Gangadhar Tilak",
      "Bipin Chandra Pal"
    ],
    "answer": "A"
  },
  {
    "n": 16,
    "subject": "History",
    "q": "Match List-I with List-II and select the correct answer using the code given below the list. List-I (Title of the book): (i) On the Origin of Species (ii) Evidence as to Man's Place in Nature (iii) Education in Ancient India (iv) What Happened in History. List-II (Author): 1. Thomas Henry Huxley 2. V. G. Childe 3. Charles Darwin 4. A. S. Altekar. Code: (i) (ii) (iii) (iv)",
    "options": [
      "3 1 4 2",
      "1 2 3 4",
      "2 3 1 4",
      "3 2 4 1"
    ],
    "answer": "A"
  },
  {
    "n": 17,
    "subject": "History",
    "q": "The famous physician during Buddha's time was",
    "options": [
      "Charaka",
      "Jivaka",
      "Kautilya",
      "Nachiketa"
    ],
    "answer": "B"
  },
  {
    "n": 18,
    "subject": "History",
    "q": "To which period of Indian history did Aryabhatta and Varahamihira (Scientist and Mathematician respectively) belong?",
    "options": [
      "Pala period",
      "Shunga-Kushana period",
      "Maurya period",
      "Gupta period"
    ],
    "answer": "D"
  },
  {
    "n": 19,
    "subject": "History",
    "q": "Who was the author of the book Tarikh-i-Firoz Shahi?",
    "options": [
      "Ziauddin Barani",
      "Al-Biruni",
      "Abul Fazl",
      "Minhaj-i-Siraj"
    ],
    "answer": "A"
  },
  {
    "n": 20,
    "subject": "History",
    "q": "Who introduced the Iqta system?",
    "options": [
      "Shamsuddin Iltutmish",
      "Ghiyasuddin Balban",
      "Muhammad Ghori",
      "Qutub-ud-din Aibak"
    ],
    "answer": "A"
  },
  {
    "n": 21,
    "subject": "History",
    "q": "Match List-I and List-II and select the correct answer using the code given below the list. List-I (Title of the book): (i) Ain-i-Akbari (ii) The Rihla (iii) Humayun-Nama (iv) Rajatarangini. List-II (Author): 1. Gulbadan Begum 2. Abul Fazl 3. Ibn Battuta 4. Kalhana. Code: (i) (ii) (iii) (iv)",
    "options": [
      "1 2 3 4",
      "2 3 1 4",
      "3 1 4 2",
      "2 4 3 1"
    ],
    "answer": "B"
  },
  {
    "n": 22,
    "subject": "History",
    "q": "Who was the founder of the secret society Abhinav Bharat?",
    "options": [
      "Ganesh Savarkar",
      "Damodar Chapekar",
      "Naren Bhattacharjee",
      "Jatin Mukherjee"
    ],
    "answer": "A"
  },
  {
    "n": 23,
    "subject": "History",
    "q": "Who was mainly responsible for introducing the Ryotwari system in Madras?",
    "options": [
      "Thomas Munro",
      "John Lawrence",
      "Macartney",
      "Elphinstone"
    ],
    "answer": "A"
  },
  {
    "n": 24,
    "subject": "History",
    "q": "The Whitley Commission was concerned with",
    "options": [
      "public health",
      "reorganization of Civil Service",
      "labour",
      "education"
    ],
    "answer": "C"
  },
  {
    "n": 25,
    "subject": "Geography",
    "q": "Consider the following statements on Arunachal Pradesh: (i) Arunachal Pradesh is the second largest among the north-eastern States of India. (ii) Based on the settlements, Arunachal Pradesh is divided into four cultural zones. Which of the statements given above is/are correct?",
    "options": [
      "(i) only",
      "(ii) only",
      "Both (i) and (ii)",
      "Neither (i) nor (ii)"
    ],
    "answer": "D"
  },
  {
    "n": 26,
    "subject": "Geography",
    "q": "Match the following International Boundaries with the countries: (i) Radcliffe — India and Pakistan (ii) Durand — India and China (iii) McMahon — Pakistan and Afghanistan. Which of the above is/are correct?",
    "options": [
      "(i) only",
      "(i) and (ii) only",
      "(i) and (iii) only",
      "(i), (ii) and (iii)"
    ],
    "answer": "A"
  },
  {
    "n": 27,
    "subject": "Geography",
    "q": "Which of the following passes is not in Arunachal Pradesh?",
    "options": [
      "Bum La",
      "Darma La",
      "Bomdi La",
      "Yonggyap La"
    ],
    "answer": "B"
  },
  {
    "n": 28,
    "subject": "Geography",
    "q": "Which of the following pairs is/are correctly matched? Census Year — India's Population Growth Rates (In Percentage): (i) 1971–1981 — 24.66 (ii) 1981–1991 — 23.87 (iii) 1991–2001 — 21.54 (iv) 2001–2011 — 17.64",
    "options": [
      "(i) and (ii) only",
      "(i), (ii) and (iii) only",
      "(ii) and (iii) only",
      "(i), (ii), (iii) and (iv)"
    ],
    "answer": "D"
  },
  {
    "n": 29,
    "subject": "Polity",
    "q": "Consider the following Particularly Vulnerable Tribal Groups (PVTGs) and their region as per the Ministry of Tribal Affairs, Government of India (2024): (i) Reang — Tripura (ii) Maram — Manipur (iii) Jarawa — Andaman and Nicobar Islands (iv) Toto — Sikkim. Which of the above pairs is/are correctly matched?",
    "options": [
      "(i) and (ii) only",
      "(iii) only",
      "(i), (ii) and (iii) only",
      "(i), (ii), (iii) and (iv)"
    ],
    "answer": "C"
  },
  {
    "n": 30,
    "subject": "Geography",
    "q": "Consider the following statements: (i) Almost all the deserts are confined within the 15°–30° latitude north and south of the equator. (ii) Deserts lie on the western part of the continents, where trade-winds are off-shore. (iii) Yardangs are important depositional features in the deserts. Which of the above statements are correct?",
    "options": [
      "(i) and (ii) only",
      "(ii) and (iii) only",
      "(i) and (iii) only",
      "(i), (ii) and (iii)"
    ],
    "answer": "A"
  },
  {
    "n": 31,
    "subject": "Geography",
    "q": "As per Census of India, 2011, Decadal Population Growth Rate (2001–2011) of Arunachal Pradesh is",
    "options": [
      "26.0",
      "17.1",
      "27.9",
      "14.8"
    ],
    "answer": "A"
  },
  {
    "n": 32,
    "subject": "Geography",
    "q": "Consider the following statements with regard to 'Davisian model of geographical cycle': (i) Landforms are the evolved products of the interactions of endogenetic and exogenetic forces. (ii) Streams erode their valleys rapidly downward until the graded condition is achieved. (iii) There is a short-period rapid rate of upliftment in land mass. Which of the above statements is/are correct?",
    "options": [
      "(i) only",
      "(ii) and (iii) only",
      "(i), (ii) and (iii)",
      "(iii) only"
    ],
    "answer": "C"
  },
  {
    "n": 33,
    "subject": "Geography",
    "q": "Consider the following pairs: Cyclone — Region: (i) Typhoons — China Sea (ii) Hurricanes — Caribbean Island (iii) Tornadoes — USA (iv) Willy Willies — Australia. Which of the pairs given above are correct?",
    "options": [
      "(ii) and (iii) only",
      "(iii) and (iv) only",
      "(i), (ii) and (iv) only",
      "(i), (ii), (iii) and (iv)"
    ],
    "answer": "D"
  },
  {
    "n": 34,
    "subject": "Geography",
    "q": "Consider the following pairs: Inland Waterways — Rivers system: (i) National Waterway 1 — Ganga-Bhagirathi-Hooghly River system (ii) National Waterway 2 — Brahmaputra River (iii) National Waterway 3 — Krishna River. Which of the pairs given above is/are correctly matched?",
    "options": [
      "(i) and (ii) only",
      "(iii) only",
      "(i), (ii) and (iii)",
      "(i) and (iii) only"
    ],
    "answer": "A"
  },
  {
    "n": 35,
    "subject": "Geography",
    "q": "Which one of the following is the Minor Industrial Region of India?",
    "options": [
      "Bangalore-Tamil Nadu Region",
      "Gurgaon-Delhi-Meerut Region",
      "Bilaspur-Korba Region",
      "Chota Nagpur Region"
    ],
    "answer": "C"
  },
  {
    "n": 36,
    "subject": "Geography",
    "q": "Consider the following pairs about local storms of hot weather season of India: Local Storms — Regions: (i) Mango Shower — Kerala and coastal areas of Karnataka (ii) Norwester — Bengal and Assam (iii) Bardoli Chheerha — Maharashtra (iv) Blossom Shower — Kerala. Which of the pairs given above are correct?",
    "options": [
      "(i) and (iv) only",
      "(ii) and (iii) only",
      "(i), (ii) and (iv) only",
      "(iii) and (iv) only"
    ],
    "answer": "C"
  },
  {
    "n": 37,
    "subject": "Geography",
    "q": "According to the Köppen's Climatic Classification (Regions), which of the following describes North-Eastern India?",
    "options": [
      "Amw",
      "E",
      "Aw",
      "Cwg"
    ],
    "answer": "D"
  },
  {
    "n": 38,
    "subject": "Current Affairs",
    "q": "The Union Cabinet (2024) has recently approved the development of National Maritime Heritage Complex (NMHC) in which of the following States?",
    "options": [
      "Odisha",
      "Tamil Nadu",
      "Kerala",
      "Gujarat"
    ],
    "answer": "D"
  },
  {
    "n": 39,
    "subject": "Geography",
    "q": "Match the following Ramsar Sites of North East Indian States: Ramsar Sites — States: (i) Deepor Beel (ii) Rudrasagar Lake (iii) Pala Lake (iv) Loktak Lake; 1. Tripura 2. Assam 3. Manipur 4. Mizoram. Select the correct code for (i), (ii), (iii), (iv).",
    "options": [
      "2, 1, 4, 3",
      "1, 2, 4, 3",
      "4, 1, 2, 3",
      "4, 2, 1, 3"
    ],
    "answer": "A"
  },
  {
    "n": 40,
    "subject": "Polity",
    "q": "According to which Article of the Indian Constitution, 'No person shall be prosecuted and punished for the same offence more than once.'?",
    "options": [
      "Article 21(A)",
      "Article 32(C)",
      "Article 20(2)",
      "Article 21(2)"
    ],
    "answer": "C"
  },
  {
    "n": 41,
    "subject": "Polity",
    "q": "Which Article of the Constitution of India guarantees citizens Right to Freedom of conscience and free profession, practice and propagation of religion?",
    "options": [
      "Article 26",
      "Article 24",
      "Article 29",
      "Article 25"
    ],
    "answer": "D"
  },
  {
    "n": 42,
    "subject": "Polity",
    "q": "Match the following: Nature of regional aspirations — States: (i) Socio-religious identity — 1. Nagaland and Mizoram (ii) Linguistic identity — 2. Jharkhand and Chhattisgarh (iii) Regional imbalance — 3. Punjab (iv) Secessionist demands on tribal identity — 4. Tamil Nadu. Select the correct code for (i), (ii), (iii), (iv).",
    "options": [
      "2, 4, 1, 3",
      "1, 2, 4, 3",
      "3, 4, 2, 1",
      "3, 1, 4, 2"
    ],
    "answer": "C"
  },
  {
    "n": 43,
    "subject": "Polity",
    "q": "Who had made a distinction between India as a fatherland (pitrabhumi) and India as the holy land (punyabhumi)?",
    "options": [
      "Deendayal Upadhyay",
      "Mahatma Gandhi",
      "V. D. Savarkar",
      "Gopal Krishna Gokhale"
    ],
    "answer": "C"
  },
  {
    "n": 44,
    "subject": "History",
    "q": "Who had formed Dravidian movement in Tamil Nadu?",
    "options": [
      "E. V. Ramasamy 'Periyar'",
      "M. Karunanidhi",
      "C. Annadurai",
      "J. Jayalalithaa"
    ],
    "answer": "A"
  },
  {
    "n": 45,
    "subject": "Polity",
    "q": "Shah Commission was appointed in",
    "options": [
      "1975",
      "1965",
      "1977",
      "1989"
    ],
    "answer": "C"
  },
  {
    "n": 46,
    "subject": "Economy",
    "q": "Which of the following ideas did not form a part of the early phase of India's development policy?",
    "options": [
      "Planning",
      "Liberalisation",
      "Cooperative farming",
      "Land reforms"
    ],
    "answer": "B"
  },
  {
    "n": 47,
    "subject": "Polity",
    "q": "Which of the following is responsible for conducting elections for local bodies?",
    "options": [
      "Election Commission of India",
      "Chief Electoral Officer",
      "State Election Commissioner",
      "As decided by the President of India"
    ],
    "answer": "C"
  },
  {
    "n": 48,
    "subject": "Polity",
    "q": "Kesavananda Bharati ruling came in the year",
    "options": [
      "1969",
      "1971",
      "1973",
      "1979"
    ],
    "answer": "C"
  },
  {
    "n": 49,
    "subject": "Polity",
    "q": "Under whose Chairpersonship was a Commission constituted to review the working of the Constitution of India?",
    "options": [
      "Justice Hidayatullah",
      "Justice J. S. Verma",
      "Justice M. N. Venkatachaliah",
      "Justice Sanjeev Verma"
    ],
    "answer": "C"
  },
  {
    "n": 50,
    "subject": "Polity",
    "q": "Which country's Constitution is known as 'Peace Constitution'?",
    "options": [
      "German Constitution of 1919",
      "Japanese Constitution of 1947",
      "Italian Constitution of 1948",
      "French Constitution of 1958"
    ],
    "answer": "B"
  }
];