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
       ['Would you use a SkillPack to study?', 'Sarah would use one to prepare for finals. If everyone could buy the course material and learn it instantly, she wonders what an exam would measure.'],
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
