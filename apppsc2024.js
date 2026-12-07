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
  },
  {
    "n": 51,
    "subject": "Polity",
    "q": "Who amongst the following argued that reordering of Hinduism wasn't possible without liberal principles?",
    "options": [
      "Swami Dayananda Saraswati",
      "V. D. Savarkar",
      "Swami Vivekananda",
      "Mahatma Gandhi"
    ],
    "answer": "C"
  },
  {
    "n": 52,
    "subject": "Polity",
    "q": "Which Article of the Directive Principles of the State Policy of the Constitution of India states that 'the citizens, men and women equally, have the right to an adequate means of livelihood.'?",
    "options": [
      "Article 38(1)",
      "Article 39(a)",
      "Article 41",
      "Article 46"
    ],
    "answer": "B"
  },
  {
    "n": 53,
    "subject": "Polity",
    "q": "Match the following: Schedule — Subject: (i) Schedule Tenth (ii) Schedule Ninth (iii) Schedule Eighth (iv) Schedule Seventh. Subjects: 1. Languages 2. Union, State and Concurrent Lists 3. Provisions regarding disqualification on ground of defection 4. Article 31(B). Select the correct code for (i), (ii), (iii), (iv).",
    "options": [
      "3, 4, 1, 2",
      "4, 2, 1, 3",
      "3, 2, 1, 4",
      "3, 1, 2, 4"
    ],
    "answer": "A"
  },
  {
    "n": 54,
    "subject": "Economy",
    "q": "Match the following: (i) Charan Singh (ii) P. C. Mahalanobis (iii) K. N. Raj (iv) Verghese Kurien. Subjects: 1. Industrialization 2. Land reforms 3. Farmers 4. Milk Cooperatives. Select the correct code for (i), (ii), (iii), (iv).",
    "options": [
      "1, 2, 3, 4",
      "3, 1, 2, 4",
      "3, 2, 1, 4",
      "1, 2, 4, 3"
    ],
    "answer": "B"
  },
  {
    "n": 55,
    "subject": "Polity",
    "q": "Which of the following Committees has recommended for the introduction of three-tier structure of PRI for the first time?",
    "options": [
      "Ashok Mehta Committee",
      "Balwant Rai Mehta Committee",
      "Gadgil Committee",
      "L. M. Singhvi Committee"
    ],
    "answer": "B"
  },
  {
    "n": 56,
    "subject": "International Relations",
    "q": "Which of the following country groups are there in G20?",
    "options": [
      "European Union and ASEAN",
      "ASEAN and African Union",
      "European Union and African Union",
      "Euro Area and African Union"
    ],
    "answer": "C"
  },
  {
    "n": 57,
    "subject": "Economy",
    "q": "Which of the following is the development financial institution which came into being in 1982 with the purpose of addressing concern on institutional credit to agriculture and rural areas?",
    "options": [
      "Grameen Bank",
      "National Bank for Agriculture and Rural Development (NABARD)",
      "National Cooperative Credit Union (NCCU)",
      "Rural Finance Corporation"
    ],
    "answer": "B"
  },
  {
    "n": 58,
    "subject": "Economy",
    "q": "Arrange the following events in a chronological order: (i) Introduction of Goods and Services Tax (ii) Nationalization of Banks (iii) New Economic Policy (iv) Second Five-Year Plan",
    "options": [
      "(iv), (i), (ii), (iii)",
      "(ii), (iv), (iii), (i)",
      "(i), (iv), (ii), (iii)",
      "(iv), (ii), (iii), (i)"
    ],
    "answer": "D"
  },
  {
    "n": 59,
    "subject": "Economy",
    "q": "Kisan Vikas Patra (KVP) is a deposit scheme in post offices which accepts a minimum amount of ____ in a year. The maximum amount which can be deposited is ____.",
    "options": [
      "₹1000, ₹10 lakh",
      "₹1000, ₹5 lakh",
      "₹10000, ₹10 lakh",
      "₹1000, unlimited"
    ],
    "answer": "D"
  },
  {
    "n": 60,
    "subject": "Environment",
    "q": "Which of the following are the main greenhouse gases?",
    "options": [
      "Oxygen, carbon dioxide, nitrogen",
      "Carbon dioxide, methane, nitrous oxide",
      "Carbon dioxide, oxygen, methane",
      "Carbon dioxide, methane, nitrogen"
    ],
    "answer": "B"
  },
  {
    "n": 61,
    "subject": "Environment",
    "q": "According to the recent data, the country which contributes the largest greenhouse emissions annually to the atmosphere, is",
    "options": [
      "India",
      "China",
      "USA",
      "UK"
    ],
    "answer": "B"
  },
  {
    "n": 62,
    "subject": "Economy",
    "q": "Which of the following organizations has played an important role in improving the payment settlement network in India and has also played an important role in the introduction of RuPay cards?",
    "options": [
      "National Securities Depositories Ltd.",
      "UIDAI",
      "National Payments Corporation of India",
      "Central Securities Depositories Ltd."
    ],
    "answer": "C"
  },
  {
    "n": 63,
    "subject": "Economy",
    "q": "Which of the following statisticians is well known for his work associated with the Second Five-Year Plan?",
    "options": [
      "D. T. Lakdawala",
      "Sukhamoy Chakraborty",
      "P. C. Mahalanobis",
      "P. R. Brahmananda"
    ],
    "answer": "C"
  },
  {
    "n": 64,
    "subject": "Economy",
    "q": "UPI stands for",
    "options": [
      "United Payments of India",
      "Unified Payments of India",
      "Unified Payments Interface",
      "Unified Payments on Internet"
    ],
    "answer": "C"
  },
  {
    "n": 65,
    "subject": "International Relations",
    "q": "Along with India, which country initiated the International Solar Alliance in 2015?",
    "options": [
      "Denmark",
      "Switzerland",
      "France",
      "Germany"
    ],
    "answer": "C"
  },
  {
    "n": 66,
    "subject": "Economy",
    "q": "Which indicator is widely used to measure income inequality?",
    "options": [
      "Pearson's coefficient",
      "Gini coefficient",
      "Schwarz coefficient",
      "None of the above"
    ],
    "answer": "B"
  },
  {
    "n": 67,
    "subject": "Economy",
    "q": "According to the World Bank database, which among the following countries is categorised as a low middle income country?",
    "options": [
      "China",
      "India",
      "Brazil",
      "Thailand"
    ],
    "answer": "B"
  },
  {
    "n": 68,
    "subject": "International Relations",
    "q": "A UN Resolution in September 2015 adopted the 2030 Agenda for Sustainable Development adopting a plan of action for people, planet and prosperity anchored with Sustainable Development Goals.",
    "options": [
      "10",
      "15",
      "17",
      "30"
    ],
    "answer": "C"
  },
  {
    "n": 69,
    "subject": "Economy",
    "q": "According to the World Migration Report, the top three countries which receive the maximum amount in terms of remittances from abroad are",
    "options": [
      "China, Brazil and Mexico",
      "India, China and Mexico",
      "USA, India and China",
      "India, China and USA"
    ],
    "answer": "B"
  },
  {
    "n": 70,
    "subject": "Environment",
    "q": "Which of the following are the functions of an Ecosystem? (i) The flow of energy (ii) The biogeochemical cycling of nutrients (iii) Photosynthesis (iv) Transpiration",
    "options": [
      "(i) and (iv) only",
      "(ii) and (iii) only",
      "(i) and (ii) only",
      "(iii) and (iv) only"
    ],
    "answer": "C"
  },
  {
    "n": 71,
    "subject": "Geography",
    "q": "The features, aerial roots, salt tolerance and viviparous reproduction are common among which of the following types of forests?",
    "options": [
      "Thorny forests",
      "Deciduous forests",
      "Mangrove forests",
      "Coniferous forests"
    ],
    "answer": "C"
  },
  {
    "n": 72,
    "subject": "Geography",
    "q": "Which one of the following crops can be grown in the water parched areas?",
    "options": [
      "Sugarcane",
      "Rice",
      "Sorghum",
      "Cotton"
    ],
    "answer": "C"
  },
  {
    "n": 73,
    "subject": "Geography",
    "q": "Oxylophytes are a group of plants that can grow under",
    "options": [
      "saline soil conditions",
      "acidic soil conditions",
      "sand and gravel",
      "marshy soil"
    ],
    "answer": "B"
  },
  {
    "n": 74,
    "subject": "Environment",
    "q": "The most important strategy to conserve biodiversity along with the human life is",
    "options": [
      "Botanical Garden",
      "Biosphere Reserve",
      "National Park",
      "Wildlife Sanctuary"
    ],
    "answer": "B"
  },
  {
    "n": 75,
    "subject": "Environment",
    "q": "The State bird of Arunachal Pradesh is",
    "options": [
      "Buceros bicornis",
      "Ithaginis cruentus",
      "Asarcornis scutulata",
      "Pavo cristatus"
    ],
    "answer": "A"
  },
  {
    "n": 76,
    "subject": "Environment",
    "q": "The Nagoya Protocol, a supplementary Protocol to the Convention on Biodiversity adopted in 2010, is about",
    "options": [
      "fair and equitable sharing of benefits arising out of use of genetic resources",
      "safe use and transport of the living modified organisms",
      "trans-border movement of the endangered species",
      "prohibitions against illegal trade of animal products"
    ],
    "answer": "A"
  },
  {
    "n": 77,
    "subject": "Geography",
    "q": "Which one of the following States of India has no National Park?",
    "options": [
      "Kerala",
      "Uttar Pradesh",
      "Gujarat",
      "Punjab"
    ],
    "answer": "D"
  },
  {
    "n": 78,
    "subject": "Environment",
    "q": "The concept of Biodiversity Hotspot was given by",
    "options": [
      "Madhav Gadgil",
      "Norman Myers",
      "Jane Goodall",
      "Salim Ali"
    ],
    "answer": "B"
  },
  {
    "n": 79,
    "subject": "Environment",
    "q": "Based on the Global Warming Potential (GWP) index developed by the IPCC, which one of the following is the most potent greenhouse gas?",
    "options": [
      "Carbon dioxide",
      "Methane",
      "Nitrous oxide",
      "Sulphur hexafluoride"
    ],
    "answer": "D"
  },
  {
    "n": 80,
    "subject": "Environment",
    "q": "Mission LiFE, Lifestyle for Environment, was introduced by the Prime Minister of India Narendra Modi during which UNFCCC, COP meeting?",
    "options": [
      "COP-28, Dubai",
      "COP-26, Glasgow",
      "COP-27, Sharm-El-Sheikh",
      "COP-21, Paris"
    ],
    "answer": "B"
  },
  {
    "n": 81,
    "subject": "History",
    "q": "Which ruler of Assam, before the 4th century, was involved in the Mahabharata War?",
    "options": [
      "Narakasura",
      "Bhagadatta",
      "Bana",
      "Mahiranga Danava"
    ],
    "answer": "B"
  },
  {
    "n": 82,
    "subject": "History",
    "q": "The language of the Khasis belongs to the",
    "options": [
      "Tibeto-Burman",
      "Aryan",
      "Mon-Khmer (Austro-Asiatic)",
      "Indo-European"
    ],
    "answer": "C"
  },
  {
    "n": 83,
    "subject": "History",
    "q": "The myth of Jamadagni's son committing matricide is associated with which of the following places?",
    "options": [
      "Parshuram Kund",
      "Malinithan",
      "Paya Tameswari",
      "Naksa Parbat"
    ],
    "answer": "A"
  },
  {
    "n": 84,
    "subject": "History",
    "q": "The Khasi Rebellion in 1830 was led by",
    "options": [
      "Tirot Singh",
      "Kiang Nongbah",
      "Bar Manik",
      "Raja Ram Singh"
    ],
    "answer": "A"
  },
  {
    "n": 85,
    "subject": "Culture",
    "q": "The Achi Lhamo dance of Tawang is a creation of the Tibetan",
    "options": [
      "Tengur",
      "Kangyur",
      "Mahabharata",
      "Ramayana"
    ],
    "answer": "D"
  },
  {
    "n": 86,
    "subject": "History",
    "q": "The McMahon Line in 1914 was signed among Britain, China and",
    "options": [
      "Russia",
      "France",
      "Burma",
      "Tibet"
    ],
    "answer": "D"
  },
  {
    "n": 87,
    "subject": "History",
    "q": "What was the sequence of the annexation of the Naga Hills by the British?",
    "options": [
      "(i), (ii), (iii) and (iv)",
      "(ii), (i), (iii) and (iv)",
      "(ii), (iv), (iii) and (i)",
      "(iv), (i), (ii) and (iii)"
    ],
    "answer": "D",
    "notes": "The source lists (i) 1875, (ii) 1889, (iii) 1904, (iv) 1866; preserve the printed sequence and options."
  },
  {
    "n": 88,
    "subject": "History",
    "q": "During World War II, in the 'South East Asian Frontier' of War, the last battle with the Japanese was",
    "options": [
      "the Battle of Imphal",
      "the Fall of Singapore",
      "the Fall of Burma",
      "the Battle of Kohima"
    ],
    "answer": "A"
  },
  {
    "n": 89,
    "subject": "Science",
    "q": "Which one of the following cells do not have the nucleus?",
    "options": [
      "Red blood corpuscles",
      "Lymphocytes",
      "Monocytes",
      "White blood corpuscles"
    ],
    "answer": "A"
  },
  {
    "n": 90,
    "subject": "Science",
    "q": "In which of the following organisms, nuclear membrane is absent?",
    "options": [
      "Amoeba",
      "Paramecium",
      "Escherichia coli",
      "Yeast cells"
    ],
    "answer": "C"
  },
  {
    "n": 91,
    "subject": "Science",
    "q": "The compound eye is present in which of the following organisms?",
    "options": [
      "Apple snail",
      "Jellyfish",
      "Turtle",
      "Honey bee"
    ],
    "answer": "D"
  },
  {
    "n": 92,
    "subject": "Science",
    "q": "Wings of butterflies, bats and birds are",
    "options": [
      "analogous",
      "homologous",
      "orthologous",
      "paralogous"
    ],
    "answer": "A"
  },
  {
    "n": 93,
    "subject": "Science",
    "q": "The series of lines present in the visible region of the hydrogen spectrum is",
    "options": [
      "Lyman",
      "Balmer",
      "Paschen",
      "Brackett"
    ],
    "answer": "B"
  },
  {
    "n": 94,
    "subject": "Science",
    "q": "Long form of the periodic table is based on the properties as a function of",
    "options": [
      "atomic size",
      "atomic mass",
      "atomic radius",
      "atomic number"
    ],
    "answer": "D"
  },
  {
    "n": 95,
    "subject": "Science",
    "q": "The electronic configuration ns²np⁵ belongs to",
    "options": [
      "alkali metals",
      "lanthanides",
      "chalcogens",
      "halogens"
    ],
    "answer": "D"
  },
  {
    "n": 96,
    "subject": "Science",
    "q": "In the reaction CH₃CHO → CH₃CH₂OH, LiAlH₄ is used as",
    "options": [
      "reducing agent",
      "oxidizing agent",
      "hydrating agent",
      "dehydrating agent"
    ],
    "answer": "A"
  },
  {
    "n": 97,
    "subject": "Science",
    "q": "If the velocity-time graph of an object in motion is a straight line inclined to the time axis, which of the following is correct?",
    "options": [
      "Velocity is uniform",
      "Both velocity and acceleration are uniform",
      "Acceleration is uniform",
      "Neither velocity nor acceleration is uniform"
    ],
    "answer": "C"
  },
  {
    "n": 98,
    "subject": "Science",
    "q": "Density of water is maximum at",
    "options": [
      "0 °C",
      "4 °C",
      "10 °C",
      "6–8 °C"
    ],
    "answer": "B"
  },
  {
    "n": 99,
    "subject": "Science",
    "q": "The change of solid directly to vapour at constant temperature is called",
    "options": [
      "regelation",
      "condensation",
      "vaporization",
      "sublimation"
    ],
    "answer": "D"
  },
  {
    "n": 100,
    "subject": "Science",
    "q": "The basic instrument employed to just detect the current is",
    "options": [
      "galvanometer",
      "ammeter",
      "wattmeter",
      "voltmeter"
    ],
    "answer": "A"
  }
];