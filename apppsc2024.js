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
  }
];
