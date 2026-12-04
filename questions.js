// Format: [subject, question, correct answer, [3 wrong options], explanation]
// Write the correct answer as text. Options are shuffled automatically, so you never count indexes.
// Run `node check.js` after editing to catch mistakes.
const QUESTIONS = [
  ["Polity", "On which date did the Constituent Assembly adopt the Constitution of India?", "26 November 1949", ["15 August 1947", "26 January 1950", "9 December 1946"], "Adopted on 26 November 1949; it came into force on 26 January 1950."],
  ["Polity", "Which Article protects life and personal liberty?", "Article 21", ["Article 14", "Article 19", "Article 32"], "Article 21 guarantees protection of life and personal liberty."],
  ["Polity", "Which Article abolishes untouchability?", "Article 17", ["Article 15", "Article 16", "Article 18"], "Article 17 abolishes untouchability and forbids its practice in any form."],
  ["Polity", "Fundamental Duties were added to the Constitution by which Amendment?", "42nd Amendment", ["44th Amendment", "73rd Amendment", "86th Amendment"], "Added in 1976 as Article 51A (Part IVA) on the Swaran Singh Committee's recommendation."],
  ["Polity", "Which Amendment gave Panchayati Raj institutions constitutional status?", "73rd Amendment", ["42nd Amendment", "44th Amendment", "74th Amendment"], "The 73rd Amendment (1992) covers Panchayats; the 74th covers urban local bodies."],
  ["History", "The Battle of Plassey was fought in which year?", "1757", ["1764", "1857", "1717"], "Robert Clive defeated Siraj-ud-Daulah at Plassey in 1757."],
  ["History", "In which year was the Quit India Movement launched?", "1942", ["1920", "1930", "1946"], "Gandhi gave the call 'Do or Die' in August 1942."],
  ["History", "Who founded the Maurya Empire?", "Chandragupta Maurya", ["Ashoka", "Bindusara", "Harshavardhana"], "Chandragupta founded it around 321 BCE with help from Chanakya."],
  ["History", "The Jallianwala Bagh massacre took place in which year?", "1919", ["1905", "1922", "1930"], "It took place on 13 April 1919 in Amritsar under General Dyer's orders."],
  ["Geography", "Which is the longest peninsular river of India?", "Godavari", ["Krishna", "Kaveri", "Narmada"], "The Godavari (about 1,465 km) is also called Dakshin Ganga."],
  ["Geography", "Through how many Indian states does the Tropic of Cancer pass?", "8", ["6", "7", "9"], "Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram."],
  ["Geography", "Which is the highest peak lying entirely within India?", "Nanda Devi", ["Kangchenjunga", "Kamet", "Saramati"], "Nanda Devi (7,816 m, Uttarakhand). Kangchenjunga lies on the Sikkim-Nepal border."],
  ["Economy", "In which year was the Reserve Bank of India established?", "1935", ["1921", "1947", "1949"], "RBI began operating on 1 April 1935 and was nationalised in 1949."],
  ["Economy", "GST was implemented in India from which date?", "1 July 2017", ["1 April 2016", "1 January 2018", "1 April 2015"], "It was introduced by the 101st Constitutional Amendment Act."],
  ["Economy", "NITI Aayog replaced the Planning Commission in which year?", "2015", ["2012", "2014", "2017"], "NITI Aayog was formed on 1 January 2015."],
  ["Economy", "What is the repo rate?", "The rate at which RBI lends short-term to commercial banks", ["The rate at which banks lend to the public", "The rate at which RBI borrows from banks", "The rate at which the government borrows from RBI"], "The rate at which RBI absorbs money from banks is the reverse repo rate."],
  ["Environment", "The Ramsar Convention is concerned with which of these?", "Wetlands", ["Ozone layer", "Desertification", "Trade in endangered species"], "It is the 1971 treaty for conservation and wise use of wetlands."],
  ["Science", "Which gas is most abundant in the Earth's atmosphere?", "Nitrogen", ["Oxygen", "Argon", "Carbon dioxide"], "Nitrogen makes up about 78% of dry air."],
  ["Science", "What is the chemical symbol for sodium?", "Na", ["So", "Sd", "S"], "Na comes from the Latin word natrium."],
  ["Science", "Deficiency of which vitamin causes scurvy?", "Vitamin C", ["Vitamin A", "Vitamin D", "Vitamin K"], "Vitamin C (ascorbic acid) deficiency causes scurvy."],
  ["Arunachal GK", "What is the capital of Arunachal Pradesh?", "Itanagar", ["Naharlagun", "Tawang", "Pasighat"], "Itanagar is the state capital."],
  ["Arunachal GK", "In which year did Arunachal Pradesh become a state?", "1987", ["1972", "1975", "1991"], "It attained statehood on 20 February 1987."],
  ["Arunachal GK", "In which district is Namdapha National Park located?", "Changlang", ["Lohit", "Tawang", "East Siang"], "Namdapha is in Changlang district, near the Myanmar border."],
  ["Arunachal GK", "By what name is the Brahmaputra known in Arunachal Pradesh?", "Siang (Dihang)", ["Jamuna", "Padma", "Tsangpo"], "It is the Tsangpo in Tibet and is called Siang or Dihang as it enters Arunachal."],
  ["Arunachal GK", "Before 1972, Arunachal Pradesh was known as:", "North-East Frontier Agency (NEFA)", ["Assam Hills Province", "Eastern Frontier Territory", "Naga Hills Tuensang Area"], "NEFA was renamed Arunachal Pradesh in 1972, when it became a Union Territory."],
  ["Arunachal GK", "Solung is the agricultural festival of which tribe?", "Adi", ["Apatani", "Nyishi", "Monpa"], "Solung is celebrated by the Adi in September."]
];
