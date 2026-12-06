// Format: [subject, question, correct answer, [3 wrong options], explanation]
// Optional 6th item: tags, e.g. { cls: 9, exam: "UPSC", year: 2019, topic: "Modern" }
//   cls   = NCERT class (6-12), makes it an NCERT question
//   exam  = "UPSC" or "APPSC" (leave out if it suits both)
//   year  = year of a past-year question
//   topic = sub-topic within the subject (e.g. Ancient / Medieval / Modern for History)
// Write the correct answer as text. Options are shuffled automatically, so you never count indexes.
// Run `node check.js` after editing to catch mistakes.
const QUESTIONS = [
  ["Polity", "On which date did the Constituent Assembly adopt the Constitution of India?", "26 November 1949", ["15 August 1947", "26 January 1950", "9 December 1946"], "Adopted on 26 November 1949; it came into force on 26 January 1950.", {topic: "Historical Evolution and Features"}],
  ["Polity", "Which Article protects life and personal liberty?", "Article 21", ["Article 14", "Article 19", "Article 32"], "Article 21 guarantees protection of life and personal liberty.", {topic: "Fundamental Rights"}],
  ["Polity", "Which Article abolishes untouchability?", "Article 17", ["Article 15", "Article 16", "Article 18"], "Article 17 abolishes untouchability and forbids its practice in any form.", {topic: "Fundamental Rights"}],
  ["Polity", "Fundamental Duties were added to the Constitution by which Amendment?", "42nd Amendment", ["44th Amendment", "73rd Amendment", "86th Amendment"], "Added in 1976 as Article 51A (Part IVA) on the Swaran Singh Committee's recommendation.", {topic: "Fundamental Duties"}],
  ["Polity", "Which Amendment gave Panchayati Raj institutions constitutional status?", "73rd Amendment", ["42nd Amendment", "44th Amendment", "74th Amendment"], "The 73rd Amendment (1992) covers Panchayats; the 74th covers urban local bodies.", {topic: "Local Government"}],
  ["History", "The Battle of Plassey was fought in which year?", "1757", ["1764", "1857", "1717"], "Robert Clive defeated Siraj-ud-Daulah at Plassey in 1757.", {topic: "Modern"}],
  ["History", "In which year was the Quit India Movement launched?", "1942", ["1920", "1930", "1946"], "Gandhi gave the call 'Do or Die' in August 1942.", {topic: "Modern"}],
  ["History", "Who founded the Maurya Empire?", "Chandragupta Maurya", ["Ashoka", "Bindusara", "Harshavardhana"], "Chandragupta founded it around 321 BCE with help from Chanakya.", {topic: "Ancient"}],
  ["History", "The Jallianwala Bagh massacre took place in which year?", "1919", ["1905", "1922", "1930"], "It took place on 13 April 1919 in Amritsar under General Dyer's orders.", {topic: "Modern"}],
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
  ["Arunachal GK", "Solung is the agricultural festival of which tribe?", "Adi", ["Apatani", "Nyishi", "Monpa"], "Solung is celebrated by the Adi in September."],
  ["Science", "Which part of a plant absorbs water and minerals from the soil?", "Roots", ["Stem", "Leaves", "Flowers"], "Roots anchor the plant and absorb water and minerals.", {cls: 6}],
  ["Geography", "What causes day and night on Earth?", "Rotation of the Earth on its axis", ["Revolution of the Earth around the Sun", "Tilt of the Moon", "Distance from the Sun"], "The Earth rotates once about every 24 hours, so one side faces the Sun at a time.", {cls: 6}],
  ["Geography", "Which is the thinnest layer of the Earth?", "Crust", ["Mantle", "Outer core", "Inner core"], "The crust is the outermost and thinnest layer.", {cls: 7}],
  ["History", "Who was the first ruler of the Delhi Sultanate?", "Qutbuddin Aibak", ["Iltutmish", "Balban", "Alauddin Khalji"], "Aibak established the Sultanate in 1206.", {cls: 7, topic: "Medieval"}],
  ["Science", "Which acid is found in lemon?", "Citric acid", ["Acetic acid", "Lactic acid", "Tartaric acid"], "Citrus fruits such as lemon and orange contain citric acid.", {cls: 7}],
  ["History", "Which Governor-General introduced the Doctrine of Lapse?", "Lord Dalhousie", ["Lord Cornwallis", "Lord Wellesley", "Lord Curzon"], "Dalhousie used it to annex states such as Satara and Jhansi.", {cls: 8, topic: "Modern"}],
  ["Science", "Which cell organelle is called the powerhouse of the cell?", "Mitochondria", ["Nucleus", "Ribosome", "Golgi body"], "Mitochondria release energy from food.", {cls: 8}],
  ["Geography", "The Standard Meridian of India is at which longitude?", "82\u00b030' E", ["77\u00b0 E", "90\u00b0 E", "68\u00b0 E"], "It passes near Mirzapur in Uttar Pradesh.", {cls: 9}],
  ["History", "In which year did the French Revolution begin?", "1789", ["1776", "1815", "1848"], "It began in 1789 with the storming of the Bastille.", {cls: 9, topic: "World"}],
  ["Economy", "Palampur, the village in the NCERT economics chapter, is in which state?", "Uttar Pradesh", ["Punjab", "Bihar", "Haryana"], "Palampur is in western Uttar Pradesh.", {cls: 9}],
  ["Science", "Who discovered the nucleus of the atom?", "Ernest Rutherford", ["J.J. Thomson", "Niels Bohr", "James Chadwick"], "Rutherford's gold foil experiment led to the nuclear model.", {cls: 9}],
  ["History", "Who is known for unifying Germany in 1871?", "Otto von Bismarck", ["Giuseppe Garibaldi", "Napoleon Bonaparte", "Klemens von Metternich"], "Bismarck, Prussia's chief minister, led unification.", {cls: 10, topic: "World"}],
  ["Geography", "Which soil is most suitable for growing cotton?", "Black soil", ["Alluvial soil", "Red soil", "Laterite soil"], "Black (regur) soil holds moisture and suits cotton.", {cls: 10}],
  ["Economy", "Which sector includes agriculture, dairy and fishing?", "Primary sector", ["Secondary sector", "Tertiary sector", "Quaternary sector"], "The primary sector uses natural resources directly.", {cls: 10}],
  ["Science", "Which gas turns lime water milky?", "Carbon dioxide", ["Oxygen", "Hydrogen", "Nitrogen"], "CO2 reacts with lime water to form calcium carbonate.", {cls: 10}],
  ["Geography", "In which layer of the atmosphere is the ozone layer found?", "Stratosphere", ["Troposphere", "Mesosphere", "Thermosphere"], "The ozone layer sits in the stratosphere and absorbs ultraviolet rays.", {cls: 11}],
  ["Polity", "Who was the Chairman of the Drafting Committee of the Constituent Assembly?", "Dr B.R. Ambedkar", ["Dr Rajendra Prasad", "Jawaharlal Nehru", "Sardar Patel"], "Dr Rajendra Prasad was the President of the Assembly.", {topic: "Historical Evolution and Features", cls: 11}],
  ["Economy", "In which year were the major economic reforms (LPG) introduced in India?", "1991", ["1980", "1985", "1997"], "The 1991 reforms liberalised, privatised and globalised the economy.", {cls: 11}],
  ["History", "Which script is associated with ancient Mesopotamia?", "Cuneiform", ["Hieroglyphics", "Brahmi", "Kharosthi"], "Cuneiform was written with wedge-shaped marks on clay tablets.", {cls: 11, topic: "World"}],
  ["History", "Which Harappan site is known for its dockyard?", "Lothal", ["Kalibangan", "Banawali", "Rakhigarhi"], "Lothal in Gujarat had a dockyard.", {cls: 12, topic: "Ancient"}],
  ["Polity", "In which year were the first general elections of independent India held?", "1951-52", ["1947", "1950", "1957"], "Held between October 1951 and February 1952.", {topic: "Elections", cls: 12}],
  ["Geography", "What is shifting cultivation called in north-east India?", "Jhum", ["Ladang", "Milpa", "Roca"], "Jhum is practised across the north-east, including Arunachal Pradesh.", {cls: 12}],
  ["Economy", "Which institution issues currency notes in India (other than the one-rupee note)?", "Reserve Bank of India", ["Ministry of Finance", "State Bank of India", "NITI Aayog"], "The one-rupee note is issued by the Ministry of Finance.", {cls: 12}]

];
