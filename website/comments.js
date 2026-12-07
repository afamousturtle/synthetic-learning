// Fictional readers in Coverline's editorial world. Entries contain reader, likes, text and optional reply target.
const readers = {
  june: ['June W.', 0], bass: ['lowC', 1], dev: ['Avi P.', 2], tea: ['secondcup', 3],
  ruth: ['Ruth M.', 4], lim: ['Mr Lim', 5], bike: ['westbound', 6], luz: ['Luz R.', 7],
  nate: ['Nate', 8], flora: ['Calendula', 9], amal: ['Amal H.', 10], ben: ['Ben K.', 11],
  dog: ['SundayWalk', 12], mei: ['Mei L.', 13], des: ['Desmond', 14], knit: ['purltwo', 15]
};
const storyComments = {
  'march-of-hours': [
    ['bass',87,"Nine thousand hours sounds pretty grim on cardboard. Most of my favourite evenings are somewhere in those hours."],
    ['luz',46,"I get that with cello. With the language I needed for work, I would gladly have skipped the evenings I spent crying over verbs.",'bass'],
    ['lim',31,"The clinic stayed open through the march. I keep wondering what it felt like to walk past those signs on the way to your appointment."],
    ['knit',12,"Glad they put carpentry on a sign too. You can know exactly where the cut goes and still ruin a very expensive board."]
  ],
  'career-changers': [
    ['ruth',64,"That line about being able to afford a week hit home. The tuition was only half my problem when I tried to retrain. The rent kept coming."],
    ['nate',37,"I'd want to read the bit about staying with the new employer. What happens if THEY let you go six months in?"],
    ['mei',24,"Also worth asking what that factory worker already knew. Someone who's spent years around a production line has a pretty good nose for dodgy inventory numbers."],
    ['tea',8,"Yes. Calling him a beginner again sells his old job short.",'mei']
  ],
  'enterprise-onboarding': [
    ['dev',57,"I'd happily skip the three weeks it took me to find things in our ticket system. I'd still want someone beside me the first time a customer says the ticket is wrong."],
    ['des',35,"The detail I liked was the companies that made mentoring LONGER. That's a much better use of my afternoon than showing somebody which menu to open."],
    ['amal',43,"What does declining look like during probation? If your whole intake goes to the Studio on Monday, staying at your desk is a pretty visible decision."],
    ['nate',14,"I'd like to hear from one of the people who stayed at their desk. HR can tell us the policy. That person can tell us what Tuesday was like.",'amal']
  ],
  'access-year-one': [
    ['luz',59,"A free literacy pack and the test fee covered would have mattered a lot in my family. I hope they keep the local partners who help people actually apply."],
    ['bike',48,"Five percent of how many appointments? I looked twice. Would love to see the wait time at a typical centre."],
    ['ruth',27,"And the number who get through verification and then find the course they need is in the paid catalogue.",'bike'],
    ['lim',16,"One free course a year makes the choice quite a big deal. Do you get to talk to an adviser before you commit?"]
  ],
  'instant-orchestra': [
    ['bass',92,"The first entry is the easy bit to hear in your head. Try getting eighty bows to leave the string together. I've been trying with eleven other people for years."],
    ['june',49,"I'd have stood up too. Walking onto that stage knowing the audience paid for your instrument takes some nerve."],
    ['ben',22,"Sure, but if I helped fund it, I'd want to know what the players were promised before they signed up.",'june'],
    ['flora',17,"I wish the piece followed one of them six months later. Does knowing what good playing sounds like make practising easier, or much more frustrating?"]
  ],
  'credential-inflation': [
    ['bike',68,"The job title still says junior. Somebody needs to explain which part of the job suddenly needs that second language."],
    ['des',36,"We do have customers in two languages. I'd interview someone who could handle those calls either way. Why insist they bought the certificate?"],
    ['amal',29,"Exactly. Let me take the language test on its own. I already speak both at home.",'des'],
    ['nate',11,"If an employer adds a requirement after you're hired, who pays for the next scan? That's where this gets personal for me."]
  ],
  'machine-taught': [
    ['flora',41,"Somebody recorded the pauses, the jokes and the awkward little corrections that taught that model Spanish. I'd like to see those people in the credits."],
    ['dev',26,"I learned from hundreds of strangers online. I couldn't list every one. A company selling a pack could at least publish which collections it paid to use."],
    ['luz',19,"My Spanish teacher spent a whole lesson on when a perfectly polite sentence sounds rude. I'd love to know how the benchmark catches that."],
    ['tea',9,"Especially whose idea of polite. My cousins and I would give different answers to the same question.",'luz']
  ],
  'language-before-landing': [
    ['luz',73,"That first conversation at the border is a big one. Being able to answer for yourself when someone is holding your passport changes how you stand there."],
    ['mei',34,"Understanding a lease would have helped me more in my first month than understanding a joke. The jokes came eventually."],
    ['bike',28,"The Foundation Catalog leaves languages out. For a nurse moving countries, what could be more vocational than talking to a patient?"],
    ['june',13,"I'd still want a local colleague for the first few shifts. Families have their own ways of saying something is wrong.",'bike']
  ],
  'tabula': [
    ['knit',66,"Everyone who bought a ticket can remember seeing her. The one person who was there every single day has to watch the recording. I can't get past that."],
    ['amal',38,"I'm glad she won the right to do it. I'm less comfortable with the idea that the woman on day twenty had to live with the decision made on day one."],
    ['ben',21,"Did she have a way to call it off from inside the performance? The waiver tells us what she agreed to beforehand.",'amal'],
    ['flora',15,"The independent developer is a whole other story. Who owns a piece of performance art when somebody else wrote the thing that made it possible?"]
  ],
  'tracer-retention': [
    ['mei',54,"143 people, all with more than sixty infusions. I'd like to know what the spread was. Sixty-one and two hundred are very different histories."],
    ['tea',39,"Thank you for including the line about no health effects observed. Seeing 31% in the headline, I thought a third of people had fallen ill."],
    ['des',25,"Agreed. I'd also like those same people offered follow-up in five years. 'Months later' is a useful first check.",'tea'],
    ['ruth',17,"My question is for employers booking repeat training. Who keeps the count if someone changes jobs?"]
  ],
  'rao-profile': [
    ['lim',48,"Being the first in your family to go to university changes how you hear the word access. Sometimes it means having somebody explain the application form."],
    ['luz',33,"I like hearing why he cares. I'd still rather hear next from Samuel Adeyemi about how the free appointments are allocated."],
    ['dev',22,"The 2035 map is what caught my eye. Taking a research result that far is quite a career, whatever you think of his pricing."],
    ['ruth',10,"A public breakdown of wait times would make the five percent promise easier to judge.",'luz']
  ],
  'mirror-debate': [
    ['ben',61,"Reading this, I changed my mind halfway through. If a Mirror can pass my memory checks, what test would convince me it didn't feel the test happening?"],
    ['dev',39,"Passing a task tells you what the array can do. I don't know how you'd go from that result to 'someone is in there'. The uncertainty runs both ways.",'ben'],
    ['amal',32,"Say they suspend erasure tomorrow. Who gets authority over a copy with my memories while it waits? Keeping it raises a consent question too."],
    ['dog',14,"I'd want the erasure step explained before the appointment. I could read the same leaflet as the next person and come to a different decision."]
  ],
  'marketplace-opens': [
    ['dev',57,"I build software. I want a review before anything I ship changes somebody's brain. I also want to know what I can do if the reviewer sells a competing pack."],
    ['mei',38,"Publish the rejection reasons. Even anonymous examples would tell small developers what counts as a failed benchmark."],
    ['nate',24,"What about a pack that passes every benchmark and is still a terrible idea? That's the decision I'd want someone outside the store involved in.",'mei'],
    ['tea',9,"As a buyer I'd like the listing to tell me who designed the test. Passing your own exam is a funny sales pitch."]
  ],
  'first-studio': [
    ['june',51,"One price for the scan and the write is helpful. I'd want to know how many days to book off work once you count the nights of sleep and the test."],
    ['bass',34,"The line about physical skills deserves a place on the front door. Reading music and getting a decent sound out of a cello are two very different purchases."],
    ['amal',27,"That sealed copy in the Vault bothers me more than the helmet. A restore would take away everything since the scan, including things I'd very much want to keep."],
    ['lim',13,"I'd bring someone with me just for that conversation. That's a lot to take in on opening day.",'amal']
  ],
  'first-human-trial': [
    ['luz',62,"Nineteen people carried on a conversation in a language they'd never studied. I'd love to hear what the examiner asked when the small talk ran out."],
    ['dev',36,"The bit about the deltas barely overlapping surprised me. Same target language, almost entirely different changes for each volunteer."],
    ['mei',31,"Please follow up with the other five as well. 'Didn't reach conversational proficiency' leaves room for a lot of different experiences."],
    ['june',18,"And ask all 24 to come back in a year. I'd be curious what stuck for someone who never got a chance to use the language.",'mei']
  ]
};

Object.assign(storyComments, {
  'oral-exam': [
    ['luz',18,"The examiner getting the station wrong feels much closer to an actual conversation than anything on my last test."],
    ['lim',11,"I'd give both answers credit. Did the listener get to the clinic? That was the question."],
    ['mei',7,"In my ward I'd want the nurse to check what the patient understood. Same answer, different stakes.",'lim']
  ],
  'keep-the-exam': [
    ["ruth", 29, "I went to one of these with a benefits letter. I knew how to upload it. I wanted someone to tell me if it was safe to hit send."],
    ["dev", 12, "Six people in a room and a waiting list outside is a real decision, though. Did anyone ask if the two groups could share the week?"],
    ["tea", 8, "Farid missing half the term sounds like my shift pattern. I’d take the appointment too."]
  ],
  'judged-on-potential': [
    ["amal", 23, "My tutor signed for the whole hour even when I spent half of it on the bus getting there. Funny thing to treat as hard evidence."],
    ["des", 12, "One good afternoon with a partner is still just one afternoon. I can see why the chair wanted something longer."],
    ["june", 5, "They already got into the workshop. Why not give the travel money to whoever needs it most?"]
  ],
  'ordinary-training': [
    ["nate", 21, "Anyone who has tried to teach with a radio going off knows who was paying for this before."],
    ["des", 16, "What happens on the shift the vessel actually is late? Hope they keep that in the log too."],
    ["ruth", 6, "I like that relief kicks in for the new pack users too. Everybody needs help on their first diversion."]
  ],
  'infusion-record': [
    ['mei',25,"The distinction between a study entry condition and a safety threshold matters. I can see sixty turning into an HR rule overnight."],
    ['bike',9,"Who pays for the referral if somebody's last employer booked most of those sessions?"],
    ['amal',15,"My physician can ask about old appointments. My line manager can have the date I'm cleared to return."]
  ],
  'second-rehearsal': [
    ["bass", 27, "The bit about the thumb! My teacher could hear me gripping before I could feel it."],
    ["flora", 14, "I’d buy another violin. A perfectly taught lesson is still no use to the kid waiting for a loan."],
    ["ben", 7, "Our library lets two people split the first lesson. It gets another case off the shelf and they can listen to each other.", "flora"]
  ],
  'consent-day-twenty': [
    ["knit", 18, "The night shift detail matters. Our staff line closes just as I clock in."],
    ["dev", 10, "Our rota lists training by name. You can strip a reason out of the email and still give it away on the wall."],
    ["june", 6, "Glad the clerk actually made the call. Both desks could have ticked a box saying staff can withdraw."]
  ],
  'language-hearing': [
    ['luz',31,"Ask the patient who's trying to describe pain whether language is a workplace skill."],
    ['lim',17,"Our literacy group could support adding a language and still ask the centre to publish its queue. Those are compatible requests."],
    ['ruth',12,"Glad someone asked about family carers. You can spend all day translating at appointments without a job title."]
  ]
});
