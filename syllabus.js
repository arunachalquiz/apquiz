// Format: { exam, paper, note?, items: [[subject, topic], ...] }
// "subject" should match a subject name in questions.js to get a Practice button.
// Edit freely: replace or extend any topic list using the official notification.
const SYLLABUS = [
  { exam: "UPSC", paper: "Prelims Paper I: General Studies", items: [
    ["Current Affairs", "Current events of national and international importance"],
    ["History", "History of India and the Indian National Movement"],
    ["Geography", "Indian and World Geography (physical, social, economic)"],
    ["Polity", "Indian Polity and Governance (Constitution, political system, Panchayati Raj, public policy, rights issues)"],
    ["Economy", "Economic and Social Development (sustainable development, poverty, inclusion, demographics, social sector)"],
    ["Environment", "Environmental ecology, biodiversity and climate change"],
    ["Science", "General Science"]] },
  { exam: "UPSC", paper: "Prelims Paper II: CSAT (qualifying, 33%)", items: [
    ["Aptitude", "Comprehension"],
    ["Aptitude", "Interpersonal skills including communication skills"],
    ["Aptitude", "Logical reasoning and analytical ability"],
    ["Aptitude", "Decision making and problem solving"],
    ["Aptitude", "General mental ability"],
    ["Aptitude", "Basic numeracy and data interpretation (Class X level)"]] },
  { exam: "APPSC", paper: "Prelims Paper I: General Studies (200 marks)",
    note: "Only the themes I found reported are listed here. Add the full topic list from the latest official notification at appsc.gov.in.",
    items: [
    ["Science", "General science"],
    ["Environment", "General issues on environment"],
    ["Arunachal GK", "Topics specific to Arunachal Pradesh and the North East"]] },
  { exam: "APPSC", paper: "Prelims Paper II: Aptitude (200 marks, minimum 33%)",
    note: "Themes as reported; confirm against the official notification.",
    items: [
    ["Aptitude", "Comprehension"],
    ["Aptitude", "Decision making"],
    ["Aptitude", "Data interpretation"]] }
];
