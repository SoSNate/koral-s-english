// ── סיפורים עם מילים מודגשות + הקראה קולית ──────────────────────────
// פורמט מילה: [[en|he|pron|learned/new]]
const toAudio = paragraphs =>
  paragraphs.join(' ').replace(/\[\[(.*?)\|.*?\]\]/g, '$1').replace(/["“”]/g, '');

const stories = [
  {
    title: "The Lost Phone 📱",
    content: [
      "Shira [[borrowed|שאלה (חפץ)|בּוֹרוֹ|learned]] her older [[sibling|אח/אחות|סִיבְּלִינְג|learned]]'s phone for a school trip. She [[promised|הבטיחה|פְּרוֹמִיס|learned]] to be [[responsible|אחראית|רִיסְפּוֹנְסִיבֶּל|learned]] and bring it back safely.",
      "But at the end of the day, Shira [[realized|הבינה|רִיאָלַייז|learned]] the phone was gone. She felt [[anxious|חרדה|אֶנְקְשֶׁס|learned]] and [[exhausted|מותשת|אֶגְזוֹסְטֶד|learned]] after searching the whole bus. [[Although|למרות ש|אוֹלְדוֹאוּ|learned]] she wanted to hide the truth, she knew that would be [[unfair|לא הוגן|אָנְפֵייר|learned]].",
      "At home, she decided to be [[honest|כנה|אוֹנֶסְט|learned]]. She [[admitted|הודתה|אֶדְמִיט|learned]] what happened and [[apologized|התנצלה|אֶפּוֹלוֹגַ'ייז|learned]]. Her brother was [[disappointed|מאוכזב|דִיסֶפּוֹיְנְטֶד|learned]], [[however|אולם|הַאוּוֶר|learned]], he didn't shout.",
      "The next morning, the bus driver called — he found the phone under a seat! Shira felt so [[relieved|הקלה|רִילִיבְד|learned]]. Her brother [[forgave|סלח|פוֹרְגֵייב|learned]] her, and Shira learned that telling the truth builds [[trust|אמון|טְרַאסְט|learned]]."
    ]
  },
  {
    title: "The Big Match ⚽",
    content: [
      "Itai was the youngest player on his football team. Before the [[tournament|טורניר|טוּרְנָמֶנְט|learned]] final, he felt [[nervous|לחוץ|נֶרְווֹס|learned]] because the [[opponent|יריב|אוֹפּוֹנֶנְט|learned]] team had never lost a game.",
      "During [[training|אימון|טְרֵיינִינְג|learned]], his [[teammate|חבר לקבוצה|טִימְמֵייט|learned]] Gal kept making fun of him. Itai wanted to [[complain|להתלונן|קוֹמְפְּלֵיין|learned]] to the coach, but he [[decided|החליט|דִיסַייד|learned]] to [[concentrate|להתרכז|קוֹנְסֶנְטְרֵייט|learned]] on the game [[instead|במקום זאת|אִינְסְטֶד|learned]].",
      "In the last minute, the [[score|תוצאה|סְקוֹר|learned]] was 1–1. Gal had the ball, but he was surrounded. He [[noticed|שם לב|נוֹטִיס|learned]] that Itai was free and passed to him. Itai kicked — goal! It was a real [[victory|ניצחון|וִיקְטוֹרִי|learned]].",
      "After the game, Gal said sorry for being [[rude|גס רוח|רוּד|learned]]. \"You [[deserve|מגיע לך|דִיזֶרְב|learned]] to be on this team,\" he said. Itai felt [[proud|גאה|פְּרַאוּד|learned]] — his [[effort|מאמץ|אֶפוֹרְט|learned]] and [[patience|סבלנות|פֵיישֶׁנְס|learned]] made him a true [[champion|אלוף|צֶ'מְפְּיוֹן|learned]]."
    ]
  },
  {
    title: "A Trip Abroad ✈️",
    content: [
      "Yael's family went [[abroad|לחו\"ל|אֶבְּרוֹד|learned]] for the first time. Their [[destination|יעד|דֶסְטִינֵישֶׁן|learned]] was Rome. Yael was very [[curious|סקרנית|קְיוּרִיאָס|learned]] and couldn't wait to see every [[landmark|אתר מפורסם|לֶנְדְמַארְק|learned]] in the city.",
      "On the first day, a [[tour guide|מדריך טיולים|טוּר גַייד|learned]] took them [[sightseeing|סיור באתרים|סַייטְסִיאִינְג|learned]]. Yael's little brother was [[bored|משועמם|בּוֹרְד|learned]] and wanted to go back to the hotel. Yael [[suggested|הציעה|סַגְ'סְט|learned]] buying him ice cream — and it worked!",
      "Then something [[unexpected|לא צפוי|אָנְאִקְסְפֶּקְטֶד|learned]] happened: the airline lost their [[luggage|מזוודות|לָאגֶ'ג'|learned]]. Mom was [[upset|נסערת|אַפְּסֶט|new]], but Yael stayed calm and [[flexible|גמישה|פְלֶקְסִיבֶּל|learned]]. \"We can buy new clothes,\" she said.",
      "Two days later, the bags arrived. At the end of the [[journey|מסע|גֶ'רְנִי|learned]], Yael bought a small [[souvenir|מזכרת|סוּבֶנִיר|learned]] for her grandmother. She [[realized|הבינה|רִיאָלַייז|learned]] that a good trip is not about perfect plans — it is about good company."
    ]
  }
];

export const storiesData = stories.map(s => ({ ...s, audio: toAudio(s.content) }));
