// ── טקסטים לקריאה + שאלות הבנה (יומיום, משפחה, חברה) ──────────────
export const readingData = [
  {
    title: "The Allowance",
    text: `Every week, Amit got a small [[allowance|דמי כיס|אֲלַאוּאֶנְס]] for doing his [[chores|מטלות בית|צ'וֹרְס]]. He wanted to save money for a new bike, but it was hard. He had a bad [[habit|הרגל|הֶאבִּיט]] of buying snacks every day.

    One day, his friend Eden [[asked|ביקשה|אַסְק]] to [[borrow|לשאול (חפץ)|בּוֹרוֹ]] some money. Amit didn't want to [[refuse|לסרב|רִיפְיוּז]], so he [[lent|השאיל|לֶנְט]] her half of what he had. [[However|אולם|הַאוּוֶר]], two weeks passed and Eden didn't pay him back.

    Amit felt [[confused|מבולבל|קוֹנְפְיוּזְד]]. He didn't want to [[argue|להתווכח|אַרְגְ'יוּ]], but he thought it was [[unfair|לא הוגן|אָנְפֵייר]]. His mother [[recommended|המליצה|רֶקוֹמֶנְד]] that he talk to Eden in a [[polite|מנומס|פּוֹלַייט]] way.

    Amit [[explained|הסביר|אִקְסְפְּלֵיין]] how he felt. Eden was [[embarrassed|נבוכה|אֶמְבָּרֶסְד]] — she simply forgot! She paid him back the next day. [[Eventually|בסופו של דבר|אִיוֶונְצְ'ואָלִי]], Amit stopped buying snacks and saved enough for his bike.`,
    questions: [
      { q: "Why did Amit get an allowance?", options: ["For good grades", "For doing his chores", "For his birthday", "For helping his neighbor"], correct: 1 },
      { q: "What bad habit did Amit have?", options: ["Waking up late", "Buying snacks every day", "Forgetting his homework", "Playing too many games"], correct: 1 },
      { q: "Why didn't Eden pay Amit back?", options: ["She didn't have money", "She was selfish", "She simply forgot", "She lost the money"], correct: 2 },
      { q: "What did Amit's mother recommend?", type: "text", correctAnswers: ["talk to eden", "to talk to eden", "talk to eden in a polite way", "be polite"] },
      { q: "What did Amit want to save money for?", type: "text", correctAnswers: ["a bike", "a new bike", "bike"] }
    ]
  },
  {
    title: "The Science Project",
    text: `Roni's teacher gave the class a big [[assignment|מטלה|אֲסַיינְמֶנְט]]: a science project in pairs. Roni had to work with Gil, a boy who everyone said was [[lazy|עצלן|לֵייזִי]].

    At first, Gil was often [[absent|נעדר|אֶבְּסֶנְט]] from their meetings, and Roni felt [[frustrated|מתוסכלת|פְרַסְטְרֵייטֶד]]. She wanted to do all the work alone, [[since|מאחר ש|סִינְס]] she cared about her [[grade|ציון|גְרֵייד]].

    [[Instead|במקום זאת|אִינְסְטֶד]], she decided to talk to him. Gil [[admitted|הודה|אֶדְמִיט]] that he was [[struggling|מתקשה|סְטְרָאגְלִינְג]] at home and needed [[support|תמיכה|סַפּוֹרְט]]. He wasn't lazy at all — he was taking care of his little brother every afternoon.

    Roni changed their [[schedule|לוח זמנים|סְקֶג'וּל]] so they could meet during lunch. Gil worked hard and came up with great ideas. Their project got the highest grade in the class, and Roni learned not to [[judge|לשפוט|גַ'אדְג']] people by what others say.`,
    questions: [
      { q: "What did everyone say about Gil?", options: ["That he was talented", "That he was lazy", "That he was rude", "That he was shy"], correct: 1 },
      { q: "Why was Gil absent from the meetings?", options: ["He didn't care", "He was sick", "He took care of his little brother", "He was at training"], correct: 2 },
      { q: "When did Roni and Gil start to meet?", options: ["In the morning", "During lunch", "On Saturday", "After dinner"], correct: 1 },
      { q: "What grade did their project get?", type: "text", correctAnswers: ["the highest grade", "highest grade", "the highest", "highest"] },
      { q: "What did Roni learn not to do?", type: "text", correctAnswers: ["judge people", "judge", "to judge people", "judge people by what others say"] }
    ]
  },
  {
    title: "The Volunteer",
    text: `During the summer, Noam decided to [[volunteer|להתנדב|וּוֹלֶנְטִיר]] at an animal shelter near his house. His friends thought it was strange. "[[Besides|חוץ מזה|בִּיסַיידְס]], it's summer vacation!" they said. "Why work for free?"

    On the first day, Noam was [[cautious|זהיר|קוֹשֶׁס]] with the big dogs. One dog, Max, was very [[nervous|עצבני|נֶרְווֹס]] and barked at everyone. The workers [[warned|הזהירו|וּוֹרְנְד]] Noam to stay away from him.

    [[Despite|למרות|דִיסְפַּייט]] the warning, Noam sat near Max's cage every day and read a book out loud. He showed a lot of [[patience|סבלנות|פֵיישֶׁנְס]]. Slowly, Max began to [[trust|לסמוך|טְרַאסְט]] him.

    At the end of the summer, a family came to [[adopt|לאמץ|אֶדוֹפְּט]] Max. The workers said it was Noam's [[effort|מאמץ|אֶפוֹרְט]] that helped Max become calm. Noam felt [[grateful|אסיר תודה|גְרֵייטְפוּל]] for the experience — it was the best summer of his life.`,
    questions: [
      { q: "Where did Noam volunteer?", options: ["At a hospital", "At an animal shelter", "At a school", "At a stadium"], correct: 1 },
      { q: "What did the workers warn Noam about?", options: ["To stay away from Max", "To come early", "Not to read books", "To wear a helmet"], correct: 0 },
      { q: "What did Noam do near Max's cage every day?", options: ["He played music", "He gave him food", "He read a book out loud", "He slept"], correct: 2 },
      { q: "What happened to Max at the end of the summer?", type: "text", correctAnswers: ["a family adopted him", "he was adopted", "adopted", "a family came to adopt him"] },
      { q: "How did Noam feel about the experience?", type: "text", correctAnswers: ["grateful", "he felt grateful"] }
    ]
  },
  {
    title: "The Skating Audition",
    text: `Maya dreamed of joining the city's [[figure skating|החלקה אמנותית|פִיגְ'ר סְקֵייטִינְג]] team. When the coach announced an [[audition|אודישן|אוֹדִישֶׁן]], Maya was [[determined|נחושה|דִיטֶרְמִינְד]] to get in.

    She went to the [[ice rink|משטח החלקה|אַייס רִינְק]] every morning before school to [[rehearse|לתרגל|רִיהֶרְס]] her [[routine|שגרה / קטע|רוּטִין]]. The hardest part was a fast [[spin|סיבוב|סְפִּין]] at the end. She kept losing her [[balance|שיווי משקל|בָּאלָאנְס]] and falling on the [[slippery|חלקלק|סְלִיפֶּרִי]] ice.

    Her friend Lia, a [[talented|מוכשרת|טָאלֶנְטִד]] skater, offered to help. Lia told her to [[imagine|לדמיין|אִימָג'ין]] the music in her head and to move with the [[rhythm|קצב|רִידְם]]. It worked — the spin became [[graceful|חיננית|גְרֵייסְפוּל]] and smooth.

    On the day of the audition, Maya wore a blue [[costume|תלבושת|קוֹסְטְיוּם]] and [[glided|גלשה|גְלַייד]] across the ice with confidence. A week later, the coach called: Maya was on the team! She thanked Lia, because [[success|הצלחה|סַקְסֶס]] is easier with a good friend.`,
    questions: [
      { q: "What team did Maya want to join?", options: ["The hockey team", "The figure skating team", "The dance team", "The football team"], correct: 1 },
      { q: "What was the hardest part of Maya's routine?", options: ["The start", "A fast spin at the end", "Jumping", "Smiling"], correct: 1 },
      { q: "What did Lia tell Maya to do?", options: ["To give up", "To skate faster", "To imagine the music in her head", "To change her costume"], correct: 2 },
      { q: "What color was Maya's costume?", type: "text", correctAnswers: ["blue"] },
      { q: "Who did Maya thank at the end?", type: "text", correctAnswers: ["lia", "her friend lia", "her friend"] }
    ]
  }
];
