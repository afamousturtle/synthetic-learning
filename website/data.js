/* Coverline · Full coverage: Cognova & Synthetic Learning */
window.COVERLINE = {
  today: '2045-06-09',
  companySite: 'https://afamousturtle.github.io/cognova/',

  outlets: {
    ledger:   {name: 'Ledger & Line',       style: 'ledger',   about: 'Business daily'},
    synapse:  {name: 'Synapse Weekly',      style: 'synapse',  about: 'Science news'},
    clinical: {name: 'The Clinical Record', style: 'clinical', about: 'Health and medicine'},
    northgate:{name: 'Northgate Review',    style: 'northgate',about: 'Ideas and opinion'},
    common:   {name: 'Common Ground',       style: 'common',   about: 'Society and work'},
    atrium:   {name: 'ATRIUM',              style: 'atrium',   about: 'Art and culture'},
    bytefront:{name: 'bytefront',           style: 'bytefront',about: 'Technology'},
    civic:    {name: 'Civic Brief',         style: 'civic',    about: 'Policy'}
  },

  sections: ['Business', 'Science & Health', 'Society', 'Culture', 'Technology', 'Policy', 'Opinion'],

  impacts: {
    time:       {label: 'Time',                 kind: 'gain', text: 'Abilities that took years to acquire can be acquired in weeks.'},
    mobility:   {label: 'Mobility',             kind: 'gain', text: 'Workers displaced in one industry can move into another.'},
    language:   {label: 'Language',             kind: 'gain', text: 'Barriers between speakers of different languages are lowered.'},
    access:     {label: 'Access',               kind: 'gain', text: 'Education no longer depends on living near a school or affording years without income.'},
    credential: {label: 'Credential inflation', kind: 'harm', text: 'When skills can be bought, employers expect more of them.'},
    twotier:    {label: 'A two-tier system',    kind: 'harm', text: 'Paying users can buy professional packs, while Access recipients can only get basic and vocational ones.'},
    employer:   {label: 'Employer power',       kind: 'harm', text: 'Workers may be expected to accept whatever packs their employer chooses.'},
    mirror:     {label: 'The Mirror debate',    kind: 'open'},
    tracer:     {label: 'Tracer retention',     kind: 'open'},
    accessgap:  {label: 'The access gap',       kind: 'open'},
    platform:   {label: 'Platform power',       kind: 'open'},
    machine:    {label: 'Machine taught',       kind: 'open'},
    body:       {label: 'The body gap',         kind: 'limit'}
  },

  stories: [
    {
      "id": "oral-exam",
      "outlet": "synapse",
      "section": "Science & Health",
      "tone": "mixed",
      "date": "2045-06-04",
      "author": "Tomoko Hirai",
      "headline": "They both passed. What did the oral exam measure?",
      "dek": "At a Singapore college, two routes to Portuguese met the same examiner. The revealing moment came when she got the answer wrong on purpose.",
      "impacts": [
        "language",
        "credential"
      ],
      "body": [
        "The examiner asked for directions to a clinic. When the student told her to change trains, she repeated the instructions back with the wrong station. Across the room a second teacher put down his pen. The interesting part was about to begin.",
        "Harbour College invited adult learners of Portuguese to sit the same oral assessment on 31 May. Some had taken evening classes. Others had completed a Cognova language pack and its Certified test. The assessors saw candidate numbers. They were asked to score whether a listener could get to the clinic, including after a misunderstanding.",
        "One candidate drew a junction in the air and gave the directions again in simpler words. Another asked the examiner to name the stop she was standing at. Both repairs worked. One assessor gave extra credit for the second strategy; his colleague thought the first answer was equally good. The disagreement was between teachers before it was between learning methods.",
        "Cognova already tests a pack against specified benchmarks. In the 2040 trial, 19 of 24 volunteers reached conversational proficiency after sleep. Neither result tells a college which conversations matter for its own qualification. A nurse, a tourist and a lecturer can all be proficient at quite different things.",
        "For the next sitting, teachers want candidates to hear the scoring criteria in advance. They also want a second examiner for disputed cases. That costs money. The trial produced examples of successful conversation; it was too small and self-selected to rank the two routes into the room."
      ]
    },
    {
      "id": "keep-the-exam",
      "outlet": "common",
      "section": "Society",
      "tone": "positive",
      "date": "2045-06-05",
      "author": "Lena Ortiz",
      "headline": "The students who asked to keep the exam",
      "dek": "An open oral test gave evening students a way to show the same skill as classmates with a paid credential. The timetable nearly defeated the idea.",
      "impacts": [
        "access",
        "language",
        "twotier"
      ],
      "body": [
        "Outside Harbour College’s Portuguese oral on 31 May, Lina Pereira was still wearing the shoes she uses on a hotel shift. She had traded a Saturday morning to get there. She wanted the college to keep the exam.",
        "Pereira speaks Portuguese with her grandmother and has taken evening classes to improve her reading. She has no Cognova certificate. A rule accepting only the commercial credential would make her pay to prove something she could demonstrate in ten minutes. At this sitting she could walk in with her college registration and speak.",
        "Down the corridor, a student who had paid for a language pack had a different complaint. He had already spent a day in a Studio, gone home for consolidation and passed Certified. A second day off work felt expensive. He would sit again if the college could explain which additional ability it was checking.",
        "The students found one point of agreement. Both wanted an evening sitting. For one, a common exam opened a door. For the other, the hour on the invitation made the same door hard to reach. A free test at nine on a Saturday can still cost a shift."
      ]
    },
    {
      "id": "judged-on-potential",
      "outlet": "northgate",
      "section": "Opinion",
      "tone": "critical",
      "date": "2045-06-06",
      "author": "Ayesha Rahman",
      "headline": "Who can afford to be judged on potential?",
      "dek": "A conversation can reveal what a certificate misses. It can also reveal which candidates already know how an interview works.",
      "impacts": [
        "credential",
        "access",
        "language"
      ],
      "body": [
        "At Harbour College’s oral assessment on 31 May, a teacher deliberately misunderstood a set of directions. It was a good question: in a hospital corridor, being understood matters more than producing a textbook sentence. I would keep it. I would change what happens to the answer.",
        "A candidate can correct a stranger politely, ask a clarifying question or simply repeat an instruction more slowly. If an examiner rewards the student who challenges her most confidently, the score starts to reflect who has learned that interrupting a person in authority is allowed. A student who pauses to be respectful may know perfectly well which train to catch.",
        "The appeal of a purchased credential is that an employer can check an ID. The appeal of a live exam is that a candidate can show something the benchmark overlooked. Handing all discretion to an interview panel trades the price of a SkillPack for a different advantage: coaching, time off and familiarity with the room.",
        "Publish two passing answers that sound quite different. Pay a second assessor to revisit a borderline recording. Offer the same task in the evening. Then tell us how often the assessors change their minds. Those details would persuade me that this experiment measures more than ease under observation."
      ]
    },
    {
      "id": "language-hearing",
      "outlet": "civic",
      "section": "Policy",
      "tone": "mixed",
      "date": "2045-06-03",
      "author": "Joel Tan",
      "headline": "Is Portuguese a workplace skill? A hearing tests the limits of the free catalog",
      "dek": "A nurse, a literacy tutor and a program administrator agree that language matters. They disagree about whose appointment should move.",
      "impacts": [
        "access",
        "accessgap",
        "language"
      ],
      "body": [
        "At a public hearing on the Foundation Catalog, a nurse asked the panel to imagine a patient who could say that something hurt but could not name the part of the body. Understanding the next sentence, she said, was as much a vocational skill as taking a temperature.",
        "Language packs are available to paying customers. Eligible adults in the Access Initiative receive one free Foundation Catalog pack a year and its Certified test. That catalog covers literacy and numeracy, digital skills and vocational skills. Calling Portuguese vocational would change who could use a free place.",
        "An adult literacy tutor supported the nurse and asked what she should tell the learner waiting to read a first employment contract. Cognova reserves 5% of Mirror capacity for the initiative. Adding an item to a catalog does not add an appointment to a clinic. The tutor would support a language pilot if its waiting times were published beside those for literacy.",
        "A community administrator proposed letting local partners nominate one occupation-specific language course. That might serve nurses quickly. It would also make two people with the same income eligible for different choices depending on their postcode. A migrant advocate asked whether a family carer would qualify under a rule written for employees.",
        "The panel closed with a request for appointment and waiting-time figures by course. The free catalog was unchanged at the end of the hearing. The unresolved question is who gets to define a basic skill: the purchaser, the learner or the person who must answer the next call at the clinic."
      ]
    },
    {
      "id": "ordinary-training",
      "outlet": "ledger",
      "section": "Business",
      "tone": "mixed",
      "date": "2045-05-30",
      "author": "Daniel Okoro",
      "headline": "She chose ordinary onboarding. Who covers the next shift?",
      "dek": "A new analyst takes her employer at its word and asks to learn beside a colleague. The cost lands on the team calendar.",
      "impacts": [
        "employer",
        "time"
      ],
      "body": [
        "On her third morning at a software support desk, a new analyst watched a senior colleague reopen a ticket. The customer had two accounts with almost identical names. This was exactly the sort of exception the company wanted its staff to learn together. It was also the third morning the senior analyst had worked with one hand off the queue.",
        "The new hire had asked to learn the employer’s systems by shadowing. She was willing to sit the same internal task as colleagues who took an Enterprise pack. What she wanted to keep was the decision over a scan and write session. Her manager accepted. He still had to find coverage for the desk.",
        "A pack-trained colleague said the Studio day had let him take paid calls sooner. He defended that choice and offered to share his notes. The mentor thought both routes needed supervision: speed with the interface did little to resolve a customer’s conflicting instructions. What changed was the number of teaching hours the team could see on its rota.",
        "Esther, the HR director at Kestrel Logic, has described an alternative route without penalty in a Coverline interview. This desk’s arrangement illustrates the practical test of such a promise. A manager can count completed tickets from day one, or compare both hires after their training period. Either measure is easy to administer. They reward different decisions."
      ]
    },
    {
      "id": "infusion-record",
      "outlet": "clinical",
      "section": "Science & Health",
      "tone": "mixed",
      "date": "2045-05-22",
      "author": "Miriam Castell",
      "headline": "When a worker changes jobs, who keeps the infusion count?",
      "dek": "An occupational-health consultation exposes a gap between a useful medical history and a record an employer has any reason to see.",
      "impacts": [
        "tracer",
        "employer"
      ],
      "body": [
        "The technician could remember the month of his last Studio visit. Counting earlier sessions across two employers took longer. At an occupational-health consultation, the physician drew a line on a blank sheet and asked him to mark each period of retraining. Neither wanted the resulting list sent back to recruitment.",
        "Each new SkillPack requires a new cycle, including a tracer infusion. In the 2044 study of 143 people who had each received more than sixty infusions, 31% still had detectable tracer months later. Investigators observed no health effects in that cohort. Sixty was an entry condition for that study, not a threshold at which a clinician can diagnose harm.",
        "A physician has a reason to ask about repeated exposure. A hiring manager asking for the same history could quietly screen out experienced workers on the basis of an uncertain risk. A union representative at the consultation favoured giving the worker a portable record to share with a clinician of their choosing.",
        "The employer’s safety officer raised a different obligation: how could she plan repeat training responsibly if she could learn nothing about previous sessions? The physician suggested a narrow referral before a new booking, with the employer receiving a scheduling recommendation rather than the worker’s lifetime log. It is a proposal, not a service currently promised by a Cognova certificate."
      ]
    },
    {
      "id": "second-rehearsal",
      "outlet": "atrium",
      "section": "Culture",
      "tone": "positive",
      "date": "2045-05-18",
      "author": "Noor Al-Sayegh",
      "headline": "After the standing ovation, she came back for a bow lesson",
      "dek": "An Instant Orchestra player and her teacher hear different things in the same uneven note. Both want a second rehearsal.",
      "impacts": [
        "body",
        "time"
      ],
      "body": [
        "The music stand was empty for the first ten minutes. An adult violinist from the Instant Orchestra was trying to make one sustained note, and every time she reached the tip of the bow her shoulder rose. Her teacher played the note back to her, then asked her to try using half the bow.",
        "Before March’s concert the player had acquired an orchestral SkillPack. She could follow Beethoven’s Fifth and hear an entry before it arrived. What she could now hear, rather painfully, was the instant her own note started to thin. For the teacher that made a familiar beginner’s lesson unusually precise.",
        "They disagreed about the concert. The violinist said having eighty people waiting for her was the reason she had picked up the instrument again. The teacher wished the organisers had paid for lessons before putting beginners on stage. An audience can give somebody courage; it can also leave them practising the movements that got them through a public mistake.",
        "Halfway through the lesson the player stopped herself before the teacher spoke. Her wrist had tightened again. She asked to repeat the passage. The pack had given her a reference sound. The small decision to stop, loosen her grip and try again belonged to the person in the room."
      ]
    },
    {
      "id": "consent-day-twenty",
      "outlet": "clinical",
      "section": "Science & Health",
      "tone": "critical",
      "date": "2044-11-12",
      "author": "Miriam Castell",
      "headline": "Consent on day one. Consent on day twenty?",
      "dek": "A gallery discussion revisits the approval of Tabula and asks who could have called time while the work was underway.",
      "impacts": [
        "platform",
        "mirror"
      ],
      "body": [
        "At a discussion after Tabula, an independent software developer asked what another artist would have to submit to get the same decision. Mara Velasco had commissioned an inverse SkillPack, challenged its rejection for four months and won conditional approval. A small developer could follow her technical work. Following her public campaign would take a different sort of budget.",
        "A clinical supervisor in the audience wanted the review to be demanding. Removing abilities over a series of public sessions is a different intervention from adding a specified skill. Cognova required a medical waiver, clinical supervision and preservation of spoken language and basic self-care. Those conditions made continued conversation possible. They left an important practical question: who initiates that conversation when everyone is waiting for the show to go on?",
        "An audience member suggested that a simple request to stop should end a session. The developer agreed, then asked who would hear a quiet request in a busy gallery. A private check-in before each session would give a participant room to speak, but would also give the supervisor considerable power to interpret hesitation.",
        "Restoration from Vault returned Velasco to her earlier state and erased her memory of the intervening month. Her later account therefore cannot settle what every day of the performance felt like. A published review procedure could give the next developer a fairer hearing. The clinician still needs a way to listen to the person who wakes up inside the approved work."
      ]
    },
    {
      id: 'march-of-hours', outlet: 'common', section: 'Society', tone: 'critical', date: '2045-06-07', author: 'Lena Ortiz',
      headline: '“Already enough”: thousands march to a Cognova Studio carrying the hours they spent learning',
      dek: 'The slow-learning movement’s March of Hours answered Cognova’s slogan with handmade signs, each naming a skill and the time it took.',
      impacts: ['credential', 'machine'],
      body: [
        'They came with cardboard and paint. Each sign named a skill and how long its carrier had spent learning it by hand: “Cello, 9,000 hours.” “Mandarin, 6 years.” “Carpentry, 22 years.”',
        'The March of Hours, organised by the slow-learning movement Enough, wound through central Singapore on Saturday and ended where its organisers had always intended: outside a Cognova Studio, one of the clinics where the company writes new skills into its customers’ brains.',
        'Enough’s members refuse Synthetic Learning. Their slogan, “Already enough,” is a direct answer to Cognova’s own two words: “Become more.”',
        '> Cello, 9,000 hours.|One of the signs carried to the Studio doors',
        'The movement was founded by Tomás Reyes, a former piano teacher, who walked near the front of the march. Organisers described the signs not as complaints but as records: proof of time spent, in a year when saving time is exactly what Cognova sells.',
        'The march caps a year in which the technology’s critics have grown more visible. A 2044 study found residual tracer material in a third of frequent users, and the bioethicist Helena Voss continues to argue that the Mirror Cognova builds of each customer’s brain may itself be a person.',
        'Cognova, which describes itself as a public benefit-oriented company, has said that it is “not replacing humanity” but “expanding what it means to be human.” Sessions at the Studio continued as scheduled.'
      ]
    },
    {
      id: 'career-changers', outlet: 'common', section: 'Society', tone: 'positive', date: '2045-05-28', author: 'Joel Tan',
      headline: 'After the plant closed: the career changers using Synthetic Learning to start again',
      dek: 'Workers displaced from one industry are moving into another in weeks, not years. The price is still the hard part.',
      impacts: ['time', 'mobility', 'twotier'],
      body: [
        'When the assembly plant closed, the people who worked there faced the usual choice: move, retrain, or wait. Retraining used to mean years of study without an income. For some of them, it now means a day in a Cognova Studio.',
        'Career changers, working adults who buy SkillPacks to enter a new field without years of retraining, are among Cognova’s core customers. Former line workers here have taken Data Analysis and Supply Chain Planning packs. Others have moved into electronics or cybersecurity.',
        'The benefit is time. Abilities that took years to acquire can be acquired in weeks, and a worker displaced in one industry can move into another before their savings run out.',
        '> Nobody here could afford three years at college. A week was possible.|A former line worker, now a data analyst',
        'The cost is real. Packs are sold at one price for the whole process, and the Access Initiative’s free Foundation Catalog does not include professional skills. Some workers paid with severance. Others were sponsored by a new employer, on condition that they stay.',
        'And a certificate is not a career. Employers say new arrivals still need time to build the judgment that only comes from doing the work. Cognova says the same: a SkillPack transfers what it specifies, and experience does not come with it.'
      ]
    },
    {
      id: 'enterprise-onboarding', outlet: 'ledger', section: 'Business', tone: 'positive', date: '2045-05-14', author: 'Daniel Okoro', interview: 'esther',
      headline: 'Weeks, not months: employers turn to Cognova Enterprise to onboard staff',
      dek: 'Companies are buying custom SkillPacks to bring new hires up to speed, and to retrain the people they already employ.',
      impacts: ['time', 'mobility', 'employer'],
      body: [
        'For most of the history of work, onboarding meant months of shadowing, manuals and mistakes. A growing number of employers now compress much of it into one day in a clinic and a few nights of sleep.',
        'Cognova Enterprise, launched in 2043, sells onboarding and workforce training contracts, including custom company SkillPacks built around an employer’s own systems and procedures. New hires spend a day in a Cognova Studio and take a Certified test once the changes have settled.',
        'Human-resources leaders describe the appeal in terms of time. A skill that once took a new analyst most of a year can be in place within weeks, which frees the probation period for what a SkillPack cannot transfer: judgment, relationships and the experience of doing the job.',
        '> We stopped measuring onboarding in quarters.|An HR director at a software company',
        'That last point matters. Cognova itself says a SkillPack transfers only what it specifies, and that judgment built over years of practice does not come with it. Several employers said they now pair Synthetic Learning with longer mentoring, not shorter.',
        'Retraining is the other half of the market. Companies moving into new lines of business are offering existing staff SkillPacks rather than hiring from outside, a shift economists say could help displaced workers move between industries.',
        'Not everyone is comfortable. Unions have started asking who chooses the packs, and what happens to an employee who declines one.'
      ]
    },
    {
      id: 'access-year-one', outlet: 'civic', section: 'Policy', tone: 'mixed', date: '2045-04-29', author: 'Joel Tan',
      headline: 'A year of the Access Initiative: free skills for some, and a debate about the other 95%',
      dek: 'Cognova’s public-benefit programme gives low-income adults one free SkillPack a year. Critics say the share of capacity it gets is too small.',
      impacts: ['access', 'accessgap', 'twotier'],
      body: [
        '“Knowledge is a right, not a privilege,” Cognova said when it announced the Access Initiative in 2044. A year on, the programme is the company’s most visible answer to the charge that Synthetic Learning will widen the gap between rich and poor.',
        'The terms are simple. Adults with household income below a national threshold, verified by a partner organisation, receive one SkillPack a year from the Foundation Catalog (literacy and numeracy, digital skills, or vocational skills), plus the Certified test at no charge.',
        'The Initiative is led by Samuel Adeyemi, a former NGO education officer. Governments and NGOs co-fund session costs, and third-party developers can donate packs to the Foundation Catalog in exchange for a reduced Marketplace commission.',
        'The criticism centres on one number. Cognova reserves 5% of its Mirror capacity, the hardware bays where each customer’s brain is reproduced, for the Initiative. The other 95% serves paying customers and enterprise contracts.',
        '> One free pack a year is not nothing. But it is not equality either.|A policy researcher who studies adult education',
        'Critics also point to what recipients may choose. Paying customers can buy professional packs in programming, finance or science. Access recipients choose from basic and vocational ones. The result, they argue, is a two-tier system built into the catalogue itself.',
        'Supporters reply that for an adult without literacy or digital skills, one free pack a year changes lives. Whether 5% is generous or token may depend on which side of the threshold you live on.'
      ]
    },
    {
      id: 'instant-orchestra', outlet: 'atrium', section: 'Culture', tone: 'mixed', date: '2045-03-22', author: 'Noor Al-Sayegh',
      headline: 'The Instant Orchestra knew every note. Their hands didn’t.',
      dek: 'Composer Idris Hallam gave 80 first-time players orchestral SkillPacks and Beethoven’s Fifth. The result was the clearest demonstration yet of what Synthetic Learning cannot do.',
      impacts: ['body', 'time'],
      body: [
        'None of the eighty players on stage had touched an instrument a few months earlier. By the night of the concert, every one of them could read the score of Beethoven’s Fifth Symphony, hear each entry before it arrived, and say exactly how their part should sound.',
        'Few of them could play it.',
        'The Instant Orchestra, organised by the composer Idris Hallam, was paid for by a crowdfunding campaign that covered 80 orchestral SkillPacks, the instruments and the hall. Each player went through Cognova’s full process: a day in a Studio, a few nights of consolidation, a Certified test.',
        'What the packs could not provide was the body. Synthetic Learning rewrites connections in the brain. It does not train fingers, lips, bow arms or breath. Cognova says so plainly: physical skills transfer poorly, because muscles, reflexes and stamina remain untrained.',
        '> Every player knew exactly how the music should sound. Few could make their hands produce it.',
        'The performance was, by turns, moving and painful. The famous opening arrived on time and out of tune. String passages fell apart and were rescued. The audience, many of them backers, stood at the end.',
        'Critics disagreed about what the evening proved. Some heard the start of a new kind of amateur musicianship. Others heard eighty people who had been sold understanding and expected mastery.'
      ]
    },
    {
      id: 'credential-inflation', outlet: 'ledger', section: 'Business', tone: 'critical', date: '2045-02-10', author: 'Priya Raman',
      headline: 'When skills can be bought, the bar rises: the quiet arrival of credential inflation',
      dek: 'Job ads increasingly list Cognova certificates as requirements. Workers say the choice to learn is becoming an obligation.',
      impacts: ['credential', 'employer', 'twotier'],
      body: [
        'Two years ago, a Cognova certificate on a CV was a curiosity. Today, recruiters say, it is often an expectation.',
        'Economists call it credential inflation: when a skill can be bought in weeks, employers begin to expect more of them. Listings that once asked for one language now ask for two. Entry-level roles ask for certified skills that used to mark a senior hire.',
        '> If everyone can buy the skill, the skill stops being the advantage. The certificate becomes the entry ticket.|A recruiter in Rotterdam',
        'The cost falls unevenly. A SkillPack is sold at one price covering the full process, and professional packs are beyond many workers’ means. Those who rely on the Access Initiative can choose only from the Foundation Catalog of literacy, numeracy, digital and vocational skills.',
        'Employer power is the related worry. As Cognova Enterprise contracts spread, workers describe being offered packs chosen by their employer, with an unspoken assumption that they will accept. Labour lawyers say employment law has little to say about a form of training that changes the brain.',
        'Each new skill also means a new scan. Synthetic Learning integrates one SkillPack at a time, so a worker asked to keep up must keep coming back.'
      ]
    },
    {
      id: 'machine-taught', outlet: 'northgate', section: 'Opinion', tone: 'critical', date: '2045-01-18', author: 'Ayesha Rahman',
      headline: 'Machine taught: who taught the machine that is teaching us?',
      dek: 'Every SkillPack is distilled from an AI model, not from a human expert. That raises questions the industry has not answered.',
      impacts: ['machine', 'platform'],
      body: [
        'When you learn Spanish from Cognova, you do not learn it from a Spanish teacher. You learn it from a SkillPack, a specification distilled from an AI model and then written into your brain as a personal set of wiring changes.',
        'That is efficient. It is also a break with every earlier form of education, in which knowledge passed, however indirectly, from one person to another.',
        'Three questions follow. First, what data were those models trained on? A model that can specify fluent Spanish or competent programming learned from the work of people who spoke, wrote and coded. Second, were those people credited, or paid? Third, and hardest: what does it mean for humans to learn from machines rather than from each other?',
        '> A skill has to come from somewhere.',
        'Cognova’s public materials describe in detail what a SkillPack contains and how it is tested. They say much less about where its knowledge came from.',
        'The company’s mission is that human potential should not be limited by time, background or access to education. It is a worthy goal. But a technology that distributes skill on demand should be able to say whose skill it is distributing.'
      ]
    },
    {
      id: 'language-before-landing', outlet: 'common', section: 'Society', tone: 'positive', date: '2044-12-05', author: 'Lena Ortiz',
      headline: 'A language before landing: the newcomers who learned before they moved',
      dek: 'For migrants, a Languages SkillPack can mean arriving able to work, rent a flat and argue in the local tongue.',
      impacts: ['language', 'mobility', 'twotier'],
      body: [
        'Her first conversation in Lisbon was with a border officer, and she had it in Portuguese. Three months earlier, the nurse from Manila could not have ordered a coffee in it.',
        'Language packs are among Cognova’s most popular, and migrants have found a use for them that the brochures only hint at: acquiring a language before relocating, or immediately after, instead of spending the first years abroad half-understood.',
        'Social workers describe the effect in practical terms. New arrivals can fill in forms, read a lease and talk to their children’s teachers. One of the hardest parts of migration, the language barrier, is lowered.',
        '> I could understand everything. I still felt like a guest.|A nurse who moved from Manila to Lisbon',
        'There are limits. A pack transfers vocabulary, grammar and comprehension. It does not transfer the years of living in a place that make a language feel like home. Accents stay. Jokes still land late.',
        'And the price puts packs beyond many of the people who would benefit most. Migrant advocates are pressing for languages to be added to the Access Initiative’s Foundation Catalog, which currently covers literacy and numeracy, digital and vocational skills.'
      ]
    },
    {
      id: 'tabula', outlet: 'atrium', section: 'Culture', tone: 'mixed', date: '2044-10-30', author: 'Noor Al-Sayegh',
      headline: 'Mara Velasco spent 30 days without anything she had learned. She remembers none of it.',
      dek: 'Tabula, the year’s most argued-over performance, needed a SkillPack that Cognova at first refused to allow.',
      impacts: ['platform'],
      body: [
        'For thirty days, Mara Velasco lived in a gallery without the skills she had spent her life acquiring. Visitors watched. Then she was restored from Cognova Vault, and the restoration erased every memory of the performance.',
        'Tabula began with a removal. Over a series of public write sessions, Velasco had her learned skills taken away. That required something Synthetic Learning had never been used for: an inverse SkillPack, specifying abilities to remove rather than add. Velasco commissioned one from an independent developer.',
        'Cognova rejected it in Marketplace review.',
        'Velasco campaigned publicly for four months, quoting the company’s own stated value back at it: “Technology should expand individual freedom of choice.” Cognova reversed its decision on three conditions: a medical waiver, clinical supervision, and that spoken language and basic self-care be left intact.',
        '> Velasco knows her own performance only through the footage.',
        'The ending is the work’s sharpest point. Restoring from the Vault returns the brain to its state at the time of the scan, and everything learned or experienced since is lost. Velasco emerged as she had been before the first session, with no memory of the month she had spent as someone else.',
        'The case has outlived the performance. It was the first public test of who decides what may be learned, or unlearned, on Cognova’s platform. For now, the answer is Cognova.'
      ]
    },
    {
      id: 'tracer-retention', outlet: 'clinical', section: 'Science & Health', tone: 'critical', date: '2044-08-19', author: 'Miriam Castell',
      headline: 'Tracer material found in 31% of frequent Synthetic Learning users months after their last session',
      dek: 'A study led by Dr. Farah Haddad found no health effects, but its authors say the long-term consequences are unknown.',
      impacts: ['tracer'],
      body: [
        'Every Synthetic Learning session begins with an infusion of synaptic tracers: nanoparticles that bind temporarily to synapses so that Cognova’s Sync scanner can read and adjust them. The word “temporarily” is now under debate.',
        'In a study published in Clinical Neurotechnology, Dr. Farah Haddad and colleagues examined 143 users who had each received more than 60 infusions. In 31% of them, tracer material was still detectable several months after their last session.',
        '> 31% of frequent users still carried tracer material months later.|Haddad et al., Clinical Neurotechnology, 2044',
        'The finding sits uneasily beside the research the technology was built on. The 2033 study led by Dr. Chidi Okafor, which first showed that infused nanoparticles could label synapses in the living primate brain, reported that the particles were fully cleared within 48 hours, with no lasting effects observed.',
        'Haddad’s team found no health effects among the users studied. But the authors stress that frequent use is new, and that the long-term consequences of retained material are unknown.',
        'Cognova says no health effects have been shown.',
        'The results do not describe most customers, who have received far fewer infusions. But heavy users exist, among them employees on enterprise retraining schedules, and their number is growing.'
      ]
    },
    {
      id: 'rao-profile', outlet: 'ledger', section: 'Business', tone: 'positive', date: '2044-06-12', author: 'Priya Raman',
      headline: 'The first in his family to go to university, Arjun Rao wants to make learning a right',
      dek: 'The neuroscientist behind Cognova on time, background, and two words: “Become more.”',
      impacts: ['access', 'time', 'accessgap'],
      body: [
        'Arjun Rao was the first person in his family to attend university. He tends to bring it up early.',
        'Before he was a chief executive, Rao was a neuroimaging scientist. In 2035 he co-authored, with Prof. Ingrid Lindqvist, the study that produced the first complete wiring map of a living human brain, without surgery. Four years later, with Dr. Wei Chen, he co-founded Cognova in Singapore.',
        'The company’s mission reads like a line from his biography: human potential should not be limited by time, socioeconomic background, or access to education.',
        '> We are not replacing humanity. We are expanding what it means to be human.|Cognova',
        'This year Cognova announced the Access Initiative, which gives low-income adults one free SkillPack a year, and appointed Samuel Adeyemi, a former NGO education officer, to run it. Critics say the 5% of Mirror capacity it receives is too little. Rao’s supporters say no company in the field has done more.',
        'Whether Cognova can live up to its mission is the question its critics keep asking. Rao has staked his career on the answer being yes.'
      ]
    },
    {
      id: 'mirror-debate', outlet: 'northgate', section: 'Opinion', tone: 'critical', date: '2043-09-15', author: 'Simon Achterberg',
      headline: 'Is there someone in the machine? The philosopher asking Cognova to stop erasing its Mirrors',
      dek: 'Helena Voss argues that an activated reproduction of a human brain cannot be assumed to lack experience.',
      impacts: ['mirror'],
      body: [
        'Each time someone learns a skill with Cognova, a copy of their brain is built. The company calls it the Mirror: the person’s full wiring map loaded onto a neuromorphic array, its physical artificial neurons set connection by connection to match the original.',
        'In the Verify stage, Cognova activates the updated Mirror in an evaluation state and tests it. Can it perform the SkillPack’s benchmark tasks? Are its memories and personality stable? Then, once the changes have been written to the customer, the Mirror is erased.',
        'Prof. Helena Voss, a bioethicist, thinks that sequence deserves far more scrutiny than it has had. In “Someone in the machine?”, published this month in Ethics of Emerging Technology, she argues that a complete, activated reproduction of a brain cannot be assumed to lack experience, and that Cognova has offered no evidence that it does.',
        '> If the Mirror may be a person, then erasing it may be a death.',
        'Voss calls for erasure to be suspended until the question is settled.',
        'Her argument turns the technology’s own premise against it. Cognova’s founding research held that learned abilities are contained in the brain’s structure, and the 2037 neuromorphic array reproduced the original brain’s activity on standard tasks. If structure is enough for skill, Voss asks, why assume it is not enough for experience?',
        'Cognova has not changed its process. Every Mirror still occupies one Mirror bay, and every Mirror is still erased after use.'
      ]
    },
    {
      id: 'marketplace-opens', outlet: 'bytefront', section: 'Technology', tone: 'critical', date: '2043-03-09', author: 'Kai Brennan',
      headline: 'Cognova opens its SkillPack Marketplace, and becomes the gatekeeper of what can be learned',
      dek: 'Third-party developers can now sell SkillPacks. Every one must first pass Cognova’s review.',
      impacts: ['platform', 'machine'],
      body: [
        'Cognova opened its Marketplace to third-party developers this week, turning Synthetic Learning from one company’s catalogue into a platform.',
        'A SkillPack is a standardised specification of a target ability, distilled from an AI model and bundled with the benchmark tasks used to verify it and to certify the learner. Until now, only Cognova made them. Independent developers can now publish their own, sold inside the Cognova Learn app, with Cognova taking a commission on each sale.',
        'The catch is review. Every third-party pack is reviewed by Cognova before listing. The company sells its own SkillPacks in the same store, which means it now evaluates the products of its competitors.',
        '> The reviewer and the rival are the same company.|A SkillPack developer',
        'Developers welcomed the opening and worried about the terms. Review is necessary, several said, when the product is a change to someone’s brain. But review decides not only which packs are sold. It decides which skills may be learned at all.',
        'Cognova says review exists to protect customers. For now, there is no one to review the reviewer.'
      ]
    },
    {
      id: 'first-studio', outlet: 'ledger', section: 'Business', tone: 'positive', date: '2042-07-01', author: 'Daniel Okoro',
      headline: 'Approved: Cognova opens its first Studio, and Synthetic Learning goes on sale',
      dek: 'Customers can now buy a skill. They will spend a day in a clinic to receive it.',
      impacts: ['time', 'body'],
      company: true,
      body: [
        'Three years after its founding in Singapore, Cognova has received regulatory approval for Synthetic Learning and opened its first Cognova Studio, the kind of clinic where every session will take place.',
        'The process takes a day: an infusion of synaptic tracers, a scan with the helmet-style Sync scanner, computation in Cognova Core while a Mirror of the customer’s brain is built and tested, then a second pass in the scanner to write the changes back. The new skill settles over the following nights of sleep, and a Certified test confirms it.',
        'Cognova is selling each SkillPack at one price, covering the whole process from scan to write. Each cycle integrates a single pack. Learning a second means returning for a new scan.',
        '> Become more.|Cognova’s slogan',
        'Every scan produces a sealed copy of the customer’s wiring map, kept in Cognova Vault. Restoring from it is possible, but it returns the brain to its state at the time of the scan, erasing everything learned or experienced since.',
        'Approval comes with limits Cognova is open about. The technology changes the brain, not the body, so physical skills transfer poorly. And a SkillPack transfers what it specifies. It cannot supply experience.'
      ]
    },
    {
      id: 'first-human-trial', outlet: 'synapse', section: 'Science & Health', tone: 'positive', date: '2040-05-20', author: 'Tomoko Hirai',
      headline: 'Nineteen of 24 volunteers learn a language they never studied in first human trial',
      dek: 'Cognova’s first-in-human trial wrote computed wiring changes into adult brains. No serious adverse events were reported.',
      impacts: ['language', 'time'],
      body: [
        'Twenty-four adults were given a language none of them had studied. They did not study it. Instead, each received a computed delta, a personal set of wiring changes, written directly into the brain. After consolidation during normal sleep, nineteen reached conversational proficiency.',
        'The trial, led by Dr. Arjun Rao and Dr. Wei Chen of the Singapore start-up Cognova and published in Clinical Neurotechnology, is the first demonstration that a skill can be written into a human brain from outside.',
        'It builds on a decade of research: synaptic tracers that make synapses readable (2033), the first full wiring map of a living human brain (2035), evidence that learned abilities are contained in the brain’s structure (2036), and neuromorphic hardware that can run a full human wiring map (2037). Last year, Chen and Rao showed how to compute the changes a target ability needs.',
        '> Deltas computed for different people shared almost no changes. Every one must be personal.',
        'Five volunteers did not reach proficiency, a reminder that synthesis does not always fully succeed. No serious adverse events were reported.',
        'Cognova says it will now seek regulatory approval.'
      ]
    }
  ],

  interviews: [
    {id: 'sarah', recorded: '2045-06-08',  file: 'college_student.mp4', role: 'Student',  name: 'Sarah', title: 'Senior, Computer Science',
     headline: 'A student on Synthetic Learning', questions: [
       ['Would you use a SkillPack to study?', 'Sarah would use one to study for exams. If everyone could learn the course material instantly, she wonders whether exams would still be necessary.'],
       ['What would change for students?', 'Sarah would use a pack for the career skills her parents expect her to learn, then spend the time she saves making music.'],
       ['What would universities be for?', 'She imagines borrowing SkillPacks for free like library books, then working with professors to put ideas from different fields to use.']
     ]},
    {id: 'esther', recorded: '2045-05-12', file: 'HR_director.mp4',     role: 'Employer', name: 'Esther', title: 'HR Director, Kestrel Logic',
     headline: 'An HR director on hiring after Synthetic Learning', questions: [
       ['Why use SkillPacks for training?', 'Esther says online courses take 10 to 20 hours, and their tests reveal little about what employees can do. She expects SkillPacks to save time and money.'],
       ['How does hiring change?', 'Esther would give more weight to how candidates think and work, opening roles to people without a background in the field.'],
       ['Can a SkillPack substitute for experience?', 'Experienced hires have handled accidents and managed risk. Esther would give a SkillPack-trained hire time to show that judgment on the job.'],
       ['Can employees opt out?', 'Esther says employees can learn another way without a penalty. She expects more people to opt in if they see it work.']
     ]},
    {id: 'arjun', recorded: '2044-06-10',  file: 'Cognova_CEO.mp4',     role: 'Founder',  name: 'Dr. Arjun Rao', title: 'Co-founder & CEO, Cognova',
     headline: 'Arjun Rao on Cognova and “Become more”', questions: [
       ['Why start Cognova?', 'Rao wanted people with little time or money for school to have a chance to learn new skills.'],
       ['How does the business pay for that mission?', 'Sales help fund the computing infrastructure. The Access Initiative offers free SkillPacks to disadvantaged communities.'],
       ['What about pressure to keep upgrading?', 'Rao says he underestimated how quickly employers would expect upgrades. He wants people to choose whether and when to use them.'],
       ['Who still gets left out?', 'Rao acknowledges that access to advanced SkillPacks is still unequal.']
     ]},
    {id: 'alice', recorded: '2040-05-24', file: 'Alice_Song.mp4', role: 'Neuroscientist', name: 'Alice Song', title: 'Assistant Professor, Department of Neurobiology, Stanford University School of Medicine',
     headline: 'A neuroscientist on how we learn', questions: [
       ['What makes Synthetic Learning a breakthrough?', 'Song says recordings of brain activity give researchers a way to model what happens as people turn sights and sounds into understanding.'],
       ['What could the model miss?', 'People with different backgrounds find their own ways to learn. Song worries that relying on a single algorithm could limit that creativity.']
     ]}
  ],

  timeline: [
    ['2033', 'Synaptic tracers shown in primates'],
    ['2035', 'First wiring map of a living human brain'],
    ['2036', 'Skills predicted from structure alone'],
    ['2037', 'Neuromorphic array at brain scale'],
    ['2039', 'Cognova founded in Singapore'],
    ['2040', 'First-in-human trial'],
    ['2042', 'Approval; first Studio opens'],
    ['2043', 'Marketplace and Enterprise launch; Voss paper'],
    ['2044', 'Access Initiative; tracer study; Tabula'],
    ['2045', 'The Instant Orchestra; the March of Hours']
  ],

  questions: [
    {key: 'mirror', title: 'Is the Mirror a person?', known: 'Each customer’s brain is reproduced as a Mirror, activated in an evaluation state to test the new skill, then erased after the session.', disputed: 'Prof. Helena Voss argues an activated reproduction of a brain cannot be assumed to lack experience, and that erasing it may be a death. She calls for erasure to be suspended.', response: 'Cognova has not changed the process. Every Mirror is erased after use.', story: 'mirror-debate'},
    {key: 'tracer', title: 'Do the tracers leave the body?', known: 'The 2033 primate study reported full clearance within 48 hours. A 2044 study of 143 users with more than 60 infusions found tracer material in 31% months later.', disputed: 'No health effects were found, but the long-term consequences of retained material are unknown.', response: 'Cognova says no health effects have been shown.', story: 'tracer-retention'},
    {key: 'accessgap', title: 'Is 5% enough?', known: 'The Access Initiative receives 5% of Mirror capacity and offers one Foundation Catalog pack a year, free, to adults below an income threshold.', disputed: 'Critics call the share token and the catalogue two-tier. Supporters say one free pack a year changes lives.', response: 'Cognova says knowledge is a right, not a privilege, and co-funds the Initiative with governments and NGOs.', story: 'access-year-one'},
    {key: 'platform', title: 'Who decides what can be learned?', known: 'Cognova sells its own SkillPacks and reviews every third-party pack before listing. It rejected, then approved, the inverse pack for Tabula.', disputed: 'Critics say the reviewer is also the competitor, and that review decides which skills may be learned at all.', response: 'Cognova says review protects customers.', story: 'marketplace-opens'},
    {key: 'machine', title: 'Whose knowledge is in a SkillPack?', known: 'Every SkillPack is distilled from an AI model, not from a human expert.', disputed: 'Critics ask what data the models were trained on, whether its creators were credited or paid, and what it means to learn from machines.', response: 'Cognova’s public materials describe what a pack contains, not where its knowledge came from.', story: 'machine-taught'}
  ],

  people: [
    ['Career changers', 'A new field without years of retraining.', 'Full prices; a certificate is not experience.'],
    ['Employers', 'Faster onboarding and retraining.', 'Rising expectations and pressure on staff.'],
    ['Migrants and travellers', 'Arrive speaking the language.', 'Packs cost too much for many who need them.'],
    ['Access recipients', 'One free Foundation pack a year.', 'Only basic and vocational packs; 5% of capacity.'],
    ['Artists', 'A new medium, as in Tabula and The Instant Orchestra.', 'Cognova’s review decides what is allowed.'],
    ['Non-users', 'The choice to learn slowly.', 'Credential inflation raises the bar for everyone.']
  ]
};

window.COVERLINE.perspectives = [
  {
    "id": "education",
    "label": "Education",
    "question": "If both students pass, what should an exam measure?",
    "intro": "On 31 May, Harbour College put evening students and SkillPack learners through the same Portuguese oral. Three publications followed the examiner, the students and the people deciding what counts as a good answer.",
    "fact": "Certified tests a specified skill after sleep consolidation. A college still chooses what its own qualification measures.",
    "stories": [
      [
        "oral-exam",
        "The examiner",
        "Two successful answers expose a disagreement about the scoring rule."
      ],
      [
        "keep-the-exam",
        "The students",
        "An open exam gives an evening student a route around a paid credential; a pack holder questions the second day off."
      ],
      [
        "judged-on-potential",
        "The columnist",
        "A live conversation can reward social confidence as readily as language ability."
      ],
      [
        "first-human-trial",
        "The original evidence",
        "The early trial measured conversational proficiency. Read what its 19 successful results actually establish."
      ]
    ],
    "interview": [
      "sarah",
      "Would students still need exams?"
    ]
  },
  {
    "id": "employment",
    "label": "Employment",
    "question": "Who gets to choose the faster route into work?",
    "intro": "Follow the money from a closed factory to a job advertisement and then into the first week on the job. A week saved means something different to the worker paying rent and the manager staffing a shift.",
    "fact": "Enterprise packs can cover an employer’s own procedures. Experience and judgment still develop on the job.",
    "stories": [
      [
        "career-changers",
        "The displaced worker",
        "A shorter transition can preserve a household’s savings. An employer-funded pack may come with a retention clause."
      ],
      [
        "credential-inflation",
        "The applicant",
        "When certificates become common, employers can raise the entry threshold for the same job."
      ],
      [
        "enterprise-onboarding",
        "The employer",
        "New hires learn the systems faster, freeing mentors to teach judgment."
      ],
      [
        "ordinary-training",
        "The colleague covering the desk",
        "A genuine opt-out depends on how managers budget mentoring and measure performance."
      ]
    ],
    "interview": [
      "esther",
      "Can employees opt out?"
    ]
  },
  {
    "id": "governance",
    "label": "Technology & governance",
    "question": "Who gets to approve a change to someone’s brain?",
    "intro": "A marketplace promises independent invention. An artist’s inverse SkillPack puts that promise through four months of review. A clinical supervisor then has to live with what approval means.",
    "fact": "Cognova reviews third-party packs and sells its own in the same store. Velasco’s inverse pack required a waiver, supervision and preserved speech and self-care.",
    "stories": [
      [
        "marketplace-opens",
        "The developer",
        "Review can protect customers while giving one company power over its competitors."
      ],
      [
        "tabula",
        "The artist",
        "Velasco challenged a rejection to make a work she could later know only through footage."
      ],
      [
        "consent-day-twenty",
        "The clinical supervisor",
        "A fair approval process still leaves the question of consent during the performance."
      ],
      [
        "mirror-debate",
        "The bioethicist",
        "Testing a change on an activated Mirror raises the question of whose interests review should protect."
      ]
    ],
    "interview": null
  },
  {
    "id": "health",
    "label": "Science & health",
    "question": "What changes after the sixtieth infusion?",
    "intro": "The first trial asked whether a skill could be written at all. Years later, repeated sessions turned a clinical question into a workplace privacy decision.",
    "fact": "A fresh cycle starts with a fresh infusion. The tracer study sampled 143 users with more than 60 infusions; researchers observed no health effects in that cohort.",
    "stories": [
      [
        "first-human-trial",
        "The trial team",
        "Nineteen volunteers reached conversational proficiency after sleep. The group was small and follow-up questions remained."
      ],
      [
        "tracer-retention",
        "The follow-up researchers",
        "Detectable material in frequent users complicates early expectations about clearance."
      ],
      [
        "infusion-record",
        "The worker and the clinician",
        "A portable history could improve care. The same record in a hiring file could harm a worker."
      ]
    ],
    "interview": [
      "alice",
      "What could the model miss?"
    ]
  },
  {
    "id": "culture",
    "label": "Culture & identity",
    "question": "What belongs to the musician who put in the hours?",
    "intro": "The orchestra’s first concert drew a standing ovation. A violin lesson and a march give two different accounts of why the years spent practising still matter.",
    "fact": "A SkillPack can convey musical understanding. Muscles, reflexes and stamina remain to be trained.",
    "stories": [
      [
        "instant-orchestra",
        "The audience",
        "Eighty first-time players knew the score; the concert exposed the distance between understanding and execution."
      ],
      [
        "second-rehearsal",
        "The player and the teacher",
        "The player values a new way into practice. Her teacher questions putting a public performance first."
      ],
      [
        "march-of-hours",
        "The marchers",
        "The cellist’s placard treats hours of practice as something worth keeping."
      ],
      [
        "machine-taught",
        "The people behind the model",
        "If abilities come from a model, who gets credit for the work that taught it?"
      ]
    ],
    "interview": null
  },
  {
    "id": "policy",
    "label": "Public policy & migration",
    "question": "Who decides which skills count as basic?",
    "intro": "A nurse’s first conversation in Lisbon, a free-course catalog and a public hearing trace the same question from a border desk to a budget decision.",
    "fact": "Eligible adults receive one Foundation Catalog pack a year and the Certified test. The initiative reserves 5% of Mirror capacity.",
    "stories": [
      [
        "language-before-landing",
        "The newcomer",
        "Portuguese made it possible to speak for herself on arrival. Language packs still cost money."
      ],
      [
        "access-year-one",
        "The program",
        "Free literacy, numeracy, digital and vocational training opens doors within a limited allocation."
      ],
      [
        "language-hearing",
        "The public hearing",
        "A nurse wants languages included. A literacy tutor asks what happens to the people already waiting."
      ],
      [
        "career-changers",
        "The worker changing fields",
        "A free foundation course and an affordable professional qualification meet different needs."
      ]
    ],
    "interview": null
  }
];
