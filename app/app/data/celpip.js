// CELPIP-General practice content. All passages and prompts are original,
// written in the style of the real test parts. Answers: index into options.
window.CELPIP = {
  reading: [
    {
      id: "r1", part: "Reading Part 1 – Correspondence", minutes: 11,
      title: "A message from a neighbour",
      passage: `Hi Daniel,

I hope you and the family are settling in well. I wanted to let you know about a few things on our street before the winter arrives. First, the city collects garbage on Tuesdays, but recycling is picked up only every second Thursday. The schedule is on the city website, and I'd recommend printing it because the dates change around holidays.

Second, when it snows more than 5 cm, every homeowner must clear the sidewalk in front of their house within 24 hours. The city does send inspectors, and the fine is $150. My husband and I are both retired, so if you're ever travelling, just text me and we'll take care of yours.

Finally, our community association is holding a potluck at the library on the 14th. It's a great way to meet people. Everyone brings one dish, and there's usually far too much food! Let me know if you'd like a ride; we have a big car.

Warm wishes,
Margaret`,
      questions: [
        { q: "Why did Margaret write to Daniel?", options: ["To complain about his sidewalk", "To share useful local information", "To ask him to join a committee", "To sell him her car"], answer: 1 },
        { q: "How often is recycling collected?", options: ["Every Tuesday", "Every Thursday", "Every two weeks", "Only on holidays"], answer: 2 },
        { q: "What happens if a sidewalk is not cleared within 24 hours?", options: ["Neighbours report it to the library", "The owner may have to pay $150", "The city clears it for free", "Garbage is not collected"], answer: 1 },
        { q: "What does Margaret offer to do?", options: ["Clear Daniel's sidewalk when he is away", "Cook a dish for Daniel", "Print the city schedule for him", "Drive him to the airport"], answer: 0 },
        { q: "What can be inferred about the potluck?", options: ["It is expensive to attend", "Food is usually not enough", "It is a friendly, informal event", "Only retired people go"], answer: 2 }
      ]
    },
    {
      id: "r2", part: "Reading Part 3 – Information", minutes: 10,
      title: "Choosing a winter tire",
      passage: `A. Many newcomers assume that all-season tires are enough for a Canadian winter. In fact, once the temperature drops below 7°C, the rubber in all-season tires begins to harden, which reduces grip even on dry roads.

B. Winter tires are made from a softer compound and have deeper grooves that push away slush. Tests show they can shorten stopping distances on ice by up to 25 percent. Look for the mountain-and-snowflake symbol on the side of the tire; this shows it meets an industry standard for severe snow.

C. In Quebec, winter tires are required by law from December 1 to March 15. Other provinces do not require them, but some insurance companies in Ontario give a discount of around 5 percent to drivers who use them.

D. Tires should be changed in the fall and stored properly in the spring. Store them in a cool, dry place, away from direct sunlight, and lying flat if they are not on rims. Many garages offer storage for a seasonal fee.

E. Finally, check your tire pressure once a month in winter. Cold air causes pressure to fall, and under-inflated tires wear out faster and use more fuel.`,
      questions: [
        { q: "Which paragraph explains why all-season tires perform worse in cold weather?", options: ["A", "B", "C", "D"], answer: 0 },
        { q: "Which paragraph mentions a financial benefit of winter tires?", options: ["B", "C", "D", "E"], answer: 1 },
        { q: "Which paragraph gives advice about keeping tires when they are not in use?", options: ["A", "C", "D", "E"], answer: 2 },
        { q: "The mountain-and-snowflake symbol shows that a tire…", options: ["is legal only in Quebec", "meets a standard for severe snow", "is an all-season tire", "has been stored correctly"], answer: 1 },
        { q: "According to the passage, low tire pressure causes…", options: ["better grip on ice", "higher fuel use", "harder rubber", "insurance discounts"], answer: 1 }
      ]
    },
    {
      id: "r3", part: "Reading Part 4 – Viewpoints", minutes: 13,
      title: "Should offices go back to five days a week?",
      passage: `Since 2020, many Canadian employers have allowed staff to work from home several days a week. Now some large banks and government departments are asking employees to return to the office full time.

Supporters of the return say that face-to-face contact builds trust and helps junior employees learn. "You can't absorb how a senior colleague handles a difficult client over a video call," says Priya Nair, a Toronto HR consultant. Downtown business owners also point out that restaurants and shops near office towers lost a large share of their customers.

Critics argue that the policy ignores the evidence. A 2024 survey of 3,000 workers found that productivity was the same or higher for most hybrid workers, and that commuting in large cities now takes an average of 70 minutes a day. "Forcing people back is about control, not results," says union representative Marc Tremblay. He warns that skilled employees, especially parents, may simply move to companies that offer flexibility.

Some experts suggest a middle path: teams, rather than head offices, should decide how many days they need together, based on the kind of work they do.`,
      questions: [
        { q: "What is the main topic of the passage?", options: ["The history of video calls", "The debate over returning to the office", "Commuting costs in Toronto", "How to manage difficult clients"], answer: 1 },
        { q: "According to Priya Nair, what is one benefit of working in the office?", options: ["Lower commuting costs", "Junior staff learn by watching others", "Higher salaries", "Fewer meetings"], answer: 1 },
        { q: "What does Marc Tremblay believe?", options: ["Productivity fell during hybrid work", "Office mandates are mainly about control", "Restaurants should get government support", "Parents prefer the office"], answer: 1 },
        { q: "The survey mentioned in the passage suggests that…", options: ["most hybrid workers were at least as productive", "commutes have become shorter", "3,000 workers want to return full time", "banks are losing employees"], answer: 0 },
        { q: "What compromise do some experts propose?", options: ["Paying workers to commute", "Letting individual teams choose their office days", "Closing downtown offices", "Working from home only in winter"], answer: 1 }
      ]
    },
    {
      id: "r4", part: "Reading Part 1 – Correspondence", minutes: 11,
      title: "A problem with an online order",
      passage: `Dear Customer Service Team,

On October 3, I ordered a standing desk (order #48213) from your website. The product page promised delivery within five business days. It is now October 20, and the desk has still not arrived. The tracking number you sent me shows that the package has been "in transit" for twelve days without any update.

I have called your hotline twice. The first time, I waited 40 minutes and the call was disconnected. The second time, an agent told me someone would call me back within 48 hours, but nobody did.

I work from home and bought this desk because of back pain, so the delay is affecting my health and my work. I would like you to either deliver the desk by Friday or refund the full amount, including the $35 shipping fee. If I do not hear from you by Wednesday, I will dispute the charge with my credit card company.

I would appreciate a prompt reply by email.

Sincerely,
Aisha Bello`,
      questions: [
        { q: "What is Aisha's main purpose in writing?", options: ["To order a new desk", "To complain and request a solution", "To thank the company", "To change her delivery address"], answer: 1 },
        { q: "How long has the package been shown as \"in transit\"?", options: ["Five days", "Twelve days", "Forty minutes", "Forty-eight hours"], answer: 1 },
        { q: "What happened when Aisha called the second time?", options: ["The call was disconnected", "She received a refund", "She was promised a call back that never came", "She spoke to a manager"], answer: 2 },
        { q: "Why is the desk important to Aisha?", options: ["It is a gift for her husband", "She has back pain and works from home", "She is starting a business", "It was very cheap"], answer: 1 },
        { q: "What will Aisha do if she gets no reply by Wednesday?", options: ["Order from another website", "Visit the store in person", "Dispute the payment with her card company", "Write a review online"], answer: 2 }
      ]
    },
    {
      id: "r5", part: "Reading Part 3 – Information", minutes: 10,
      title: "Getting a family doctor in a new province",
      passage: `A. When you move to a new province, your health coverage from the old province usually continues for up to three months. Apply for the new provincial card as soon as you arrive, because some provinces have a waiting period before coverage begins.

B. Finding a family doctor can take time. Most provinces run a central waiting list. In Nova Scotia, for example, you register online with the Need a Family Practice Registry, and you are contacted when a doctor becomes available.

C. While you wait, you can use walk-in clinics. These do not require an appointment, but waits can be long, so it is best to arrive early in the morning. Some clinics now let you join the line online.

D. For non-emergency advice, call 811. This free service connects you with a registered nurse 24 hours a day, and is available in most provinces in several languages.

E. Emergency departments should be used only for serious problems such as chest pain, difficulty breathing, or major injuries. Using them for minor issues increases waiting times for everyone.`,
      questions: [
        { q: "Which paragraph describes a free phone service?", options: ["B", "C", "D", "E"], answer: 2 },
        { q: "Which paragraph advises arriving early?", options: ["A", "B", "C", "D"], answer: 2 },
        { q: "Why should you apply for a new health card immediately?", options: ["Because the old card is cancelled at once", "Because there may be a waiting period", "Because doctors require it for 811", "Because it is cheaper in the first month"], answer: 1 },
        { q: "The Need a Family Practice Registry is…", options: ["a walk-in clinic", "an emergency number", "a waiting list for family doctors", "an insurance company"], answer: 2 },
        { q: "Which situation is appropriate for an emergency department?", options: ["A mild cold", "A prescription refill", "Difficulty breathing", "A question about vaccines"], answer: 2 }
      ]
    },
    {
      id: "r6", part: "Reading Part 4 – Viewpoints", minutes: 13,
      title: "Phones in classrooms",
      passage: `Several Canadian provinces have recently banned students from using cell phones during class time. Ontario's rule, which took effect in 2024, requires phones to be silenced and out of sight, except when a teacher allows them for learning.

Many teachers welcome the change. "Before the ban, I spent ten minutes of every lesson asking students to put their phones away," says Calgary teacher Rebecca Lam. She believes students now talk to each other more at lunch and concentrate better in class.

However, some parents have concerns. Ibrahim Yusuf, a father of two, worries about emergencies. "If something happens at school, I want my children to be able to reach me immediately," he says. Others point out that phones can be useful learning tools, for example for looking up words or taking photos of notes.

Researchers say the evidence is mixed. Some studies show small improvements in test scores after bans, especially for weaker students, while others find little difference. Most agree that how the rule is enforced matters more than the rule itself.`,
      questions: [
        { q: "What does Ontario's rule require?", options: ["Phones must be left at home", "Phones must be silent and hidden unless the teacher permits", "Phones may be used at lunch only", "Parents must sign a form"], answer: 1 },
        { q: "What change has Rebecca Lam noticed?", options: ["Students talk more and focus better", "Test scores have doubled", "Lessons are ten minutes shorter", "Parents call the school more"], answer: 0 },
        { q: "What is Ibrahim Yusuf's main concern?", options: ["Cost of phones", "Cheating on tests", "Contacting his children in an emergency", "Students taking photos of teachers"], answer: 2 },
        { q: "What do researchers mostly agree on?", options: ["Bans always raise scores", "Bans never work", "Enforcement matters more than the rule", "Phones should be allowed everywhere"], answer: 2 },
        { q: "The word \"mixed\" in the last paragraph means…", options: ["combined with other things", "not clearly positive or negative", "confusing to read", "strongly negative"], answer: 1 }
      ]
    },
    {
      id: "r7", part: "Reading Part 2 – Diagram (table)", minutes: 9,
      title: "Choosing a gym membership",
      passage: `FitZone memberships (monthly, taxes included)

| Plan | Price | Hours | Classes | Pool | Guest passes |
|---|---|---|---|---|---|
| Basic | $29 | 6 am–10 pm | Not included | No | None |
| Plus | $45 | 24 hours | 4 per month | No | 1 per month |
| Premium | $69 | 24 hours | Unlimited | Yes | 4 per month |
| Student (with ID) | $25 | 6 am–10 pm | 2 per month | Yes | None |

Sign-up fee: $50 (waived for 12-month contracts). Cancel any time with 30 days' notice.

Email from Kofi to his friend:
"Hi Ben, I'm thinking of joining FitZone with my wife. We both work night shifts, so we usually train around 2 am. I don't care about classes, but my wife wants to swim at least twice a week. We'd like to stay for a full year to avoid the ______ ."`,
      questions: [
        { q: "Which plan is cheapest for someone who trains at 2 am?", options: ["Basic", "Plus", "Premium", "Student"], answer: 1 },
        { q: "Which plan should Kofi's wife choose?", options: ["Basic", "Plus", "Premium", "Student"], answer: 2 },
        { q: "Complete Kofi's sentence: \"to avoid the ______\"", options: ["guest passes", "sign-up fee", "30 days' notice", "pool charge"], answer: 1 },
        { q: "Which plan includes a pool but limited hours?", options: ["Basic", "Plus", "Premium", "Student"], answer: 3 },
        { q: "How much notice is needed to cancel?", options: ["None", "1 week", "30 days", "12 months"], answer: 2 }
      ]
    },
    {
      id: "r8", part: "Reading Part 1 – Correspondence", minutes: 11,
      title: "Planning a team farewell",
      passage: `Hi everyone,

As most of you know, Grace is retiring at the end of the month after 22 years with the company. A few of us would like to organize a surprise lunch for her on Friday the 28th.

We've booked a private room at Rosa's Kitchen, which is a ten-minute walk from the office. The set menu costs $32 per person, including tip. The company has agreed to pay for Grace's meal and for a gift, so we're only asking each of you to cover your own lunch.

For the gift, we're thinking of a framed photo of the team and a voucher for the garden centre, since Grace is always talking about her vegetables. If you have a better idea, please tell Samuel by Wednesday.

Most importantly, please don't mention any of this to Grace! Her manager will tell her she has a "client lunch" so she doesn't get suspicious. Reply to this email by Tuesday so I can confirm numbers with the restaurant.

Thanks,
Lucy`,
      questions: [
        { q: "What is the main purpose of the email?", options: ["To announce Grace's promotion", "To organise a surprise farewell lunch", "To book a client meeting", "To collect money for a garden"], answer: 1 },
        { q: "Who pays for Grace's meal?", options: ["Lucy", "Samuel", "The company", "Each colleague"], answer: 2 },
        { q: "Why was the garden centre voucher suggested?", options: ["It is near the restaurant", "Grace enjoys growing vegetables", "It was cheaper than other gifts", "Samuel works there"], answer: 1 },
        { q: "What will Grace be told about the lunch?", options: ["Nothing at all", "That it is her farewell", "That it is a client lunch", "That it is cancelled"], answer: 2 },
        { q: "By when must colleagues reply to Lucy?", options: ["Monday", "Tuesday", "Wednesday", "Friday"], answer: 1 }
      ]
    },
    {
      id: "r9", part: "Reading Part 2 – Diagram (schedule)", minutes: 9,
      title: "Choosing an English conversation class",
      passage: `Maple Community Centre – Winter English Classes (8 weeks, starting January 12)

| Class | Day & time | Level | Fee | Childcare |
|---|---|---|---|---|
| Everyday English | Mon & Wed 6–8 pm | Beginner | Free | Yes |
| Workplace English | Tue 7–9 pm | Intermediate | $60 | No |
| Test Prep (CELPIP/IELTS) | Sat 9 am–12 pm | Upper-intermediate | $120 | Yes |
| Conversation Café | Thu 1–2:30 pm | All levels | Free | No |

Register online or at the front desk. A placement test is required for all paid classes. Seniors (65+) get 50% off paid classes.

Email from Ngozi to her neighbour:
"Hi Rose, I finally have time for English classes! I work 9 to 5 on weekdays, so evenings or weekends are best. My English is already quite good, but I need a higher score for immigration. I'll have to bring my son, who is four. I think the ______ class is perfect for me."`,
      questions: [
        { q: "Which class should Ngozi choose?", options: ["Everyday English", "Workplace English", "Test Prep (CELPIP/IELTS)", "Conversation Café"], answer: 2 },
        { q: "Why is the Conversation Café unsuitable for Ngozi?", options: ["It is too expensive", "It meets during her working hours", "It is only for beginners", "It needs a placement test"], answer: 1 },
        { q: "What must Ngozi do before joining her class?", options: ["Pay at the front desk only", "Take a placement test", "Show proof of age", "Attend a Conversation Café"], answer: 1 },
        { q: "How much would a 67-year-old pay for Workplace English?", options: ["Free", "$30", "$60", "$120"], answer: 1 },
        { q: "Which free class offers childcare?", options: ["Everyday English", "Workplace English", "Test Prep", "Conversation Café"], answer: 0 }
      ]
    },
    {
      id: "r10", part: "Reading Part 1 – Correspondence", minutes: 11,
      title: "A reply from the landlord",
      passage: `Dear Mr. Adeyemi,

Thank you for your email of March 2 about the leaking kitchen tap and the broken lock on the back door. I am sorry for the inconvenience, and especially for the delay in replying; I have been out of the country for a family emergency.

I have arranged for a plumber, Dave from QuickFix, to visit on Thursday between 10 am and 1 pm. If this time does not suit you, please call him directly at 555-0148 to choose another slot this week. The lock is a more urgent safety issue, so a locksmith will come tomorrow morning at 8 am. You do not need to be home; I will let him in with my spare key, if that is acceptable to you.

You also asked whether you could paint the second bedroom. I am happy for you to do so as long as you choose a light, neutral colour. I will pay for the paint if you send me the receipt, but I cannot pay for your time.

Finally, a reminder that the building's fire alarm test is on the 20th at 11 am.

Best regards,
Helen Park`,
      questions: [
        { q: "Why did Helen reply late?", options: ["She was on holiday", "She had a family emergency abroad", "She lost Mr. Adeyemi's email", "She was waiting for the plumber"], answer: 1 },
        { q: "What should Mr. Adeyemi do if Thursday morning is inconvenient?", options: ["Email Helen", "Fix the tap himself", "Phone the plumber to rearrange", "Wait until next week"], answer: 2 },
        { q: "Why is the locksmith coming before the plumber?", options: ["The locksmith is cheaper", "The lock is a safety concern", "The plumber is on holiday", "Mr. Adeyemi asked for it"], answer: 1 },
        { q: "What does Helen agree to pay for?", options: ["The paint only", "The paint and his time", "A professional painter", "Nothing"], answer: 0 },
        { q: "What condition does Helen set for painting?", options: ["It must be done on the 20th", "He must use a neutral, light colour", "She must be present", "Only the kitchen may be painted"], answer: 1 }
      ]
    },
    {
      id: "r11", part: "Reading Part 3 – Information", minutes: 10,
      title: "Saving for your child's education",
      passage: `A. A Registered Education Savings Plan (RESP) is a special account that helps parents save for their children's studies after high school. Money in the account grows tax-free until it is withdrawn.

B. The biggest advantage is the Canada Education Savings Grant. The government adds 20 percent to the first $2,500 you contribute each year, which means up to $500 per child annually, to a lifetime maximum of $7,200.

C. Families with lower incomes may also receive the Canada Learning Bond. It provides up to $2,000 per child, and parents do not need to contribute any money of their own to receive it. However, the child must have a Social Insurance Number.

D. RESPs can be opened at most banks and credit unions. Some private "group plans" have strict rules and high fees, so read the contract carefully, and ask how much you would lose if you stopped contributing.

E. If the child does not continue their education, you can usually transfer the money to a sibling's plan or withdraw your own contributions without penalty. The government grants, however, must be returned.`,
      questions: [
        { q: "Which paragraph explains what happens if the child does not go to college or university?", options: ["A", "B", "D", "E"], answer: 3 },
        { q: "Which paragraph warns about high fees?", options: ["B", "C", "D", "E"], answer: 2 },
        { q: "How much can the government grant add per child each year?", options: ["$500", "$2,000", "$2,500", "$7,200"], answer: 0 },
        { q: "What is required to receive the Canada Learning Bond?", options: ["A $2,500 contribution", "A high family income", "A Social Insurance Number for the child", "A group plan"], answer: 2 },
        { q: "According to paragraph A, money in an RESP…", options: ["is taxed every year", "grows without tax until withdrawn", "can only be used for high school", "must be withdrawn after five years"], answer: 1 }
      ]
    },
    {
      id: "r12", part: "Reading Part 4 – Viewpoints", minutes: 13,
      title: "Should newcomers be required to pass a language test to rent?",
      passage: `A proposal by a group of property managers in one Ontario city has caused a heated debate. They suggest that new tenants should show basic English or French skills before signing a lease, arguing that misunderstandings about rules, rent payments and safety are common.

"Last winter, a tenant didn't understand a notice about a water shutdown and flooded two apartments," says manager Paul Greco. "We're not trying to exclude anyone. We just want everyone to understand their responsibilities."

Housing advocates strongly disagree. Fatima Haidari, who runs a settlement agency, calls the idea discriminatory and probably illegal under the provincial Human Rights Code. "Newcomers already struggle to find housing. Adding a language test would push families into overcrowded or unsafe homes," she says. She points out that landlords could solve the problem by translating key notices or using pictures.

A lawyer interviewed for this article agreed that refusing tenants because of language would likely violate human rights law. She suggested that cities fund free translation services for small landlords instead.

The city council is expected to discuss the issue next month, but most councillors have already said they will not support a language requirement.`,
      questions: [
        { q: "What do the property managers propose?", options: ["Higher rent for newcomers", "A basic language requirement before signing a lease", "Free English classes for tenants", "Translating all leases"], answer: 1 },
        { q: "Why does Paul Greco mention the flooding?", options: ["To show a misunderstood notice caused damage", "To complain about old pipes", "To ask for insurance money", "To criticize the city"], answer: 0 },
        { q: "What does Fatima Haidari suggest landlords do instead?", options: ["Hire more managers", "Translate notices or use pictures", "Raise deposits", "Ask tenants to take classes"], answer: 1 },
        { q: "What is the lawyer's opinion?", options: ["The test would be legal", "Refusing tenants for language would probably break the law", "Landlords should decide", "Tenants should pay for translation"], answer: 1 },
        { q: "What is the likely outcome at city council?", options: ["The proposal will probably be rejected", "It will become law next month", "It will be tested in one building", "Councillors are evenly divided"], answer: 0 }
      ]
    },
    {
      id: "r13", part: "Reading Part 1 – Correspondence", minutes: 11,
      title: "Volunteering at the food bank",
      passage: `Hi Kemi,

It was great to meet you at the newcomer fair last week, and thank you for signing up to volunteer with us at Eastside Food Bank!

Before your first shift, please complete our online safety training. It takes about 45 minutes and you'll receive a certificate at the end; just bring it with you on your first day. You'll also need closed-toe shoes, because we move heavy boxes in the warehouse.

You mentioned that you speak Yoruba and French. That's wonderful! Many of our clients speak French, so after a few weeks in the warehouse, you could move to the front desk to help with registration, if you'd like. We'd also love your help translating our new welcome flyer into French.

Shifts are three hours long. We are most short of volunteers on Saturday mornings, but you are welcome to choose any time that works for you through our online calendar. If you can't make a shift, please cancel at least 24 hours in advance so we can find someone else.

Finally, volunteer hours can be included on your résumé, and after 50 hours we're happy to write a reference letter.

See you soon,
Martin
Volunteer Coordinator`,
      questions: [
        { q: "What must Kemi bring to her first shift?", options: ["Her résumé", "Her training certificate", "A French dictionary", "A reference letter"], answer: 1 },
        { q: "Why must volunteers wear closed-toe shoes?", options: ["It is a uniform rule", "They handle heavy boxes", "The floor is often wet", "Clients prefer it"], answer: 1 },
        { q: "Why might Kemi later work at the front desk?", options: ["She has a certificate", "Many clients speak French", "The warehouse is closing", "She asked for an easier job"], answer: 1 },
        { q: "What does Martin ask volunteers to do if they cannot attend?", options: ["Find a replacement", "Cancel at least a day before", "Call him on the day", "Work an extra shift"], answer: 1 },
        { q: "What will the food bank offer after 50 hours of volunteering?", options: ["A paid job", "A reference letter", "Free food", "A French course"], answer: 1 }
      ]
    },
    {
      id: "r14", part: "Reading Part 3 – Information", minutes: 10,
      title: "Avoiding rental scams",
      passage: `A. Rental scams are increasingly common in big Canadian cities, and newcomers are often targeted because they may be searching for homes from abroad. Knowing the warning signs can save you thousands of dollars.

B. Be suspicious if the rent is far below other listings in the same neighbourhood. Scammers often copy photos from real listings and advertise them at an attractive price to get many replies quickly.

C. Never send a deposit before you or someone you trust has seen the unit in person and met the landlord. A common trick is to claim the landlord is "working overseas" and will mail the keys after payment.

D. Ask to see identification and confirm that the person actually owns the property. In many provinces you can search land title records online for a small fee. Also check that the lease follows your province's standard form, if one exists.

E. If you think you have been targeted, report it to the Canadian Anti-Fraud Centre and your local police. Even if you have not lost money, your report can help protect others.`,
      questions: [
        { q: "Which paragraph explains why newcomers are frequent victims?", options: ["A", "B", "C", "D"], answer: 0 },
        { q: "Which paragraph describes a trick involving keys sent by mail?", options: ["B", "C", "D", "E"], answer: 1 },
        { q: "Which paragraph advises checking who owns the property?", options: ["A", "B", "D", "E"], answer: 2 },
        { q: "Why do scammers advertise low prices?", options: ["To pay less tax", "To attract many responses quickly", "Because the units are small", "Because the law requires it"], answer: 1 },
        { q: "According to paragraph E, why report a scam even if you lost no money?", options: ["To get compensation", "To help protect other people", "To get a lower rent", "Because it is required by law"], answer: 1 }
      ]
    }
  ],

  listening: [
    {
      id: "l1", part: "Listening Part 1 – Problem solving",
      title: "Lost luggage at the airport",
      script: [
        ["W", "Hi, I just arrived on the flight from Calgary, and my suitcase didn't come out on the carousel."],
        ["M", "I'm sorry to hear that. Can I see your boarding pass and baggage tag?"],
        ["W", "Sure, here they are. It's a large black suitcase with a red ribbon on the handle."],
        ["M", "Thank you. It looks like your bag was left in Calgary because of a late connection. It will be on the next flight, which lands at nine tonight."],
        ["W", "Tonight? I'm staying at a hotel downtown, and I have a job interview tomorrow morning. All my clothes are in that bag."],
        ["M", "I understand. We can deliver the suitcase to your hotel at no cost, probably before midnight. In the meantime, you can buy essential items and we'll reimburse you up to one hundred dollars. Just keep the receipts."],
        ["W", "Okay, that helps. Should I fill out a form?"],
        ["M", "Yes, please write your hotel address and a phone number here, and I'll give you a reference number to track the delivery online."]
      ],
      questions: [
        { q: "Why didn't the woman's suitcase arrive?", options: ["It was stolen", "It was left in Calgary", "It was sent to the wrong city", "It was too heavy"], answer: 1 },
        { q: "Why is the woman worried?", options: ["She has a job interview tomorrow", "She will miss her connection", "She lost her passport", "Her hotel is fully booked"], answer: 0 },
        { q: "What does the airline offer?", options: ["A free flight", "A hotel room", "Free delivery and up to $100 for essentials", "A new suitcase"], answer: 2 },
        { q: "What must the woman keep?", options: ["Her baggage tag", "Her receipts", "Her boarding pass", "The red ribbon"], answer: 1 },
        { q: "What will the reference number let her do?", options: ["Claim more money", "Track the delivery online", "Change her flight", "Enter the hotel"], answer: 1 }
      ]
    },
    {
      id: "l2", part: "Listening Part 2 – Daily life conversation",
      title: "Planning a child's birthday",
      script: [
        ["M", "So, have you decided where to have Tobi's party?"],
        ["W", "I was thinking of the trampoline park, but it's thirty dollars per child, and he wants to invite the whole class."],
        ["M", "That's over seven hundred dollars! What about the community centre? We rented the hall last year for a hundred and twenty."],
        ["W", "True, but then we have to organize the games ourselves. Remember how tired we were?"],
        ["M", "My brother said he'd help this year. He's great with kids. And we could hire a magician for an hour instead of planning everything."],
        ["W", "That's not a bad idea. A magician is maybe two hundred dollars. Even with food, we'd stay under four hundred."],
        ["M", "Exactly. And we could take Tobi and two close friends to the trampoline park another weekend, as a special treat."],
        ["W", "He'd love that. Okay, I'll call the community centre tomorrow to check if the hall is free on the twelfth."]
      ],
      questions: [
        { q: "Why is the woman unsure about the trampoline park?", options: ["It is too far", "It is too expensive for the whole class", "Tobi doesn't like it", "It is closed on the twelfth"], answer: 1 },
        { q: "What problem did they have last year?", options: ["The hall was too small", "They were exhausted from running games", "The magician didn't come", "The food was bad"], answer: 1 },
        { q: "Who will help with the party?", options: ["The man's brother", "Tobi's teacher", "A neighbour", "The woman's sister"], answer: 0 },
        { q: "What is the estimated total cost of their plan?", options: ["Under $200", "Under $400", "About $700", "About $120"], answer: 1 },
        { q: "What will the woman do next?", options: ["Book the magician", "Call the community centre", "Visit the trampoline park", "Send invitations"], answer: 1 }
      ]
    },
    {
      id: "l3", part: "Listening Part 3 – Information",
      title: "Library services for newcomers",
      script: [
        ["M", "Good evening, and welcome to the Westside Public Library information session. I'm Daniel, the newcomer services coordinator."],
        ["M", "First, your library card is free for anyone who lives in the city. Just bring photo ID and something showing your address, like a lease or a utility bill."],
        ["M", "With your card, you can borrow up to fifty items at once, including books, movies, and even laptops for two weeks. We also lend museum passes, so families can visit the science centre for free."],
        ["M", "Many of you asked about English classes. We run free conversation circles on Tuesday and Thursday evenings. You don't need to register; just drop in. If you're preparing for an English test like CELPIP, we also offer a six-week course on Saturday mornings, but that one requires registration because spaces are limited."],
        ["M", "Finally, our career centre helps with résumés and job applications. You can book a thirty-minute appointment with a counsellor online or at the front desk."]
      ],
      questions: [
        { q: "What do you need to get a library card?", options: ["A fee and a passport", "Photo ID and proof of address", "A job letter", "Registration a week before"], answer: 1 },
        { q: "Which item can be borrowed for two weeks, according to the speaker?", options: ["Bicycles", "Laptops", "Cameras", "Tablets only"], answer: 1 },
        { q: "What is special about the museum passes?", options: ["They are only for seniors", "They let families visit the science centre free", "They cost $10", "They are only on weekends"], answer: 1 },
        { q: "What must you do to join the test preparation course?", options: ["Just drop in", "Register in advance", "Pay a deposit", "Take a test first"], answer: 1 },
        { q: "How long are career counselling appointments?", options: ["15 minutes", "30 minutes", "45 minutes", "One hour"], answer: 1 }
      ]
    },
    {
      id: "l4", part: "Listening Part 4 – News item",
      title: "New bus routes in the city",
      script: [
        ["M", "In local news, the city announced today that four new bus routes will begin operating on March 1st. The routes will connect fast-growing neighbourhoods in the north end with the downtown core and the new hospital."],
        ["M", "City officials say the changes respond to complaints from residents who currently need two transfers and up to ninety minutes to reach downtown. With the new express route, the trip should take about forty minutes."],
        ["M", "The project costs twelve million dollars, with half paid by the provincial government. However, to fund the service, two quieter routes in the west end will run only every forty-five minutes instead of every twenty."],
        ["M", "Some west-end residents are unhappy. A local seniors' group says many of its members do not drive and will now face long waits in the cold. The city says it will review ridership after six months."]
      ],
      questions: [
        { q: "What is the main goal of the new routes?", options: ["To reduce traffic downtown", "To connect north-end neighbourhoods to downtown and the hospital", "To replace the subway", "To serve tourists"], answer: 1 },
        { q: "How long will the express trip take?", options: ["About 20 minutes", "About 40 minutes", "About 45 minutes", "About 90 minutes"], answer: 1 },
        { q: "Who is paying half the cost?", options: ["The federal government", "The provincial government", "Bus riders", "A private company"], answer: 1 },
        { q: "Why are west-end residents unhappy?", options: ["Fares are increasing", "Their buses will come less often", "Their routes are cancelled completely", "The hospital is moving"], answer: 1 },
        { q: "What will the city do after six months?", options: ["Cancel the express route", "Review how many people use the service", "Build a new hospital", "Lower fares"], answer: 1 }
      ]
    },
    {
      id: "l5", part: "Listening Part 5 – Discussion",
      title: "Choosing a team project",
      script: [
        ["W", "Okay, we need to decide which project to recommend to the director. Ahmed, you prefer the mobile app?"],
        ["M", "Yes. Our customers keep asking for it, and the competition already has one. I think we'll lose younger clients if we wait."],
        ["W2", "I agree it's important, but the budget is tight. The app would need an outside developer for at least eight months. Upgrading our phone system is cheaper and our call wait times are terrible right now."],
        ["M", "That's fair, but the phone system only fixes today's problem. The app could reduce calls, because people could check their accounts themselves."],
        ["W", "Good point. What if we start with a small version of the app — just account balances and payments — and use the savings to improve the phone system next year?"],
        ["W2", "I could support that, as long as we set a clear limit on the cost."],
        ["M", "Agreed. I'll prepare a cost estimate for a basic version by Friday."]
      ],
      questions: [
        { q: "Why does Ahmed support the mobile app?", options: ["It is cheaper", "Customers want it and competitors have one", "The director asked for it", "He is a developer"], answer: 1 },
        { q: "What is the second woman's main concern?", options: ["Security", "The limited budget", "Customer complaints about the app", "Hiring staff"], answer: 1 },
        { q: "According to Ahmed, how could the app help with the phone problem?", options: ["It would replace the phone system", "Customers could serve themselves and call less", "It would record calls", "It would hire more agents"], answer: 1 },
        { q: "What compromise is reached?", options: ["Build a full app immediately", "Upgrade phones only", "Start with a basic app and improve phones later", "Do nothing this year"], answer: 2 },
        { q: "What will Ahmed do by Friday?", options: ["Hire a developer", "Present to the director", "Prepare a cost estimate", "Upgrade the phones"], answer: 2 }
      ]
    },
    {
      id: "l6", part: "Listening Part 6 – Viewpoints",
      title: "Is a four-day work week realistic?",
      script: [
        ["M", "Interest in the four-day work week is growing. Supporters point to trials in several countries where employees worked thirty-two hours for the same pay."],
        ["M", "In many of those trials, companies reported that productivity stayed the same, while sick days and staff turnover fell. Workers said they had more time for family and exercise, and felt less stressed."],
        ["M", "However, critics argue that the results may not apply to every industry. Hospitals, schools, and factories cannot simply close one day a week; they would need to hire more staff, which raises costs. Small businesses, in particular, may not be able to afford this."],
        ["M", "Others say the trials were voluntary, so the companies that joined were probably already well suited to the idea."],
        ["M", "Perhaps the most realistic view is that the four-day week will spread in office jobs, where results are measured by output, while other sectors look for different kinds of flexibility, such as predictable schedules."]
      ],
      questions: [
        { q: "What happened in many four-day-week trials?", options: ["Productivity dropped sharply", "Productivity stayed similar and sick days fell", "Pay was reduced", "Staff turnover increased"], answer: 1 },
        { q: "Why might hospitals struggle with a four-day week?", options: ["They would need more staff", "Patients prefer weekends", "Doctors are unionized", "It is illegal"], answer: 0 },
        { q: "What criticism is made about the trials?", options: ["They were too long", "Participating companies chose to join", "They were only in Canada", "They paid workers less"], answer: 1 },
        { q: "What does the speaker suggest is most realistic?", options: ["All sectors will adopt it", "No sector will adopt it", "It will spread in office jobs; others will find other flexibility", "It will be required by law"], answer: 2 },
        { q: "What is the speaker's overall tone?", options: ["Angry", "Balanced", "Humorous", "Completely opposed"], answer: 1 }
      ]
    },
    {
      id: "l7", part: "Listening Part 1 – Problem solving",
      title: "A problem with a phone bill",
      script: [
        ["W", "Hello, I'm calling about my phone bill. It's two hundred and ten dollars this month, but my plan is only sixty-five."],
        ["M", "I'm sorry about that. Let me look at your account. I see the extra charges are for international calls to Nigeria, about a hundred and forty dollars."],
        ["W", "Yes, I call my mother every week, but I added an international package last month. It was supposed to include five hundred minutes."],
        ["M", "Let me check. You're right, you requested it on the third, but it was never activated. That was our mistake."],
        ["W", "So will I have to pay those charges?"],
        ["M", "No. I'll remove the international charges completely, and I've activated the package now, so it starts today. Because of the trouble, I'll also give you a credit of twenty dollars on your next bill."],
        ["W", "Thank you. Will I get a confirmation?"],
        ["M", "Yes, you'll receive an email within the hour. Your new total for this month is sixty-five dollars plus tax."]
      ],
      questions: [
        { q: "Why is the woman calling?", options: ["To cancel her plan", "Her bill is much higher than expected", "Her phone is broken", "To change her number"], answer: 1 },
        { q: "What caused the extra charges?", options: ["Data use abroad", "International calls without the package active", "A late payment fee", "A new phone"], answer: 1 },
        { q: "Whose mistake was it?", options: ["The woman's", "Her mother's", "The phone company's", "Nobody's"], answer: 2 },
        { q: "What extra compensation does the man offer?", options: ["A free phone", "A $20 credit", "Free calls for a year", "A lower monthly plan"], answer: 1 },
        { q: "How will the woman receive confirmation?", options: ["By text message", "By email", "By mail", "On her next bill only"], answer: 1 }
      ]
    },
    {
      id: "l8", part: "Listening Part 2 – Daily life conversation",
      title: "Choosing where to live",
      script: [
        ["M", "I've found two apartments online. One is in the downtown area, and the other is near your new office in Mississauga."],
        ["W", "What's the difference in rent?"],
        ["M", "Downtown is two thousand three hundred a month for one bedroom. The Mississauga one is two thousand for two bedrooms, and it has parking."],
        ["W", "The extra bedroom would be great when my sister visits. But I don't drive yet, so parking doesn't matter much."],
        ["M", "True. But downtown is an hour by train from your office, and the trains are often delayed in winter."],
        ["W", "That's a lot of commuting. On the other hand, downtown is where all our friends live, and there's so much to do."],
        ["M", "We could try Mississauga for a year. If we miss the city, we can move when the lease ends."],
        ["W", "That makes sense. Can you book a viewing for Saturday?"]
      ],
      questions: [
        { q: "What is one advantage of the Mississauga apartment?", options: ["It's closer to their friends", "It's cheaper and larger", "It's near a train station", "It's newly built"], answer: 1 },
        { q: "Why is parking not important to the woman?", options: ["She has no car and doesn't drive yet", "Parking is free everywhere", "She prefers cycling", "Her sister has the car"], answer: 0 },
        { q: "What does the man say about the trains?", options: ["They are expensive", "They are often late in winter", "They don't go to Mississauga", "They are very crowded"], answer: 1 },
        { q: "What does the woman like about downtown?", options: ["It's quieter", "Friends and activities are there", "It's closer to her office", "The rent is lower"], answer: 1 },
        { q: "What do they decide?", options: ["To live downtown", "To try Mississauga for a year", "To keep looking", "To buy a house"], answer: 1 }
      ]
    },
    {
      id: "l9", part: "Listening Part 3 – Information",
      title: "First day at a new job: orientation",
      script: [
        ["W", "Good morning, everyone, and welcome to Northgate Logistics. I'm Sandra from Human Resources, and I'll walk you through your first week."],
        ["W", "Today you'll get your ID badge and laptop. Please keep your badge with you at all times. You'll need it to enter the building and to use the printers."],
        ["W", "Tomorrow you'll complete health and safety training. It's mandatory, and you cannot work in the warehouse area until you've passed the short quiz at the end."],
        ["W", "Your first pay will arrive two weeks from Friday by direct deposit. If you haven't given us your banking information yet, please do so before Wednesday, or your first pay will be delayed."],
        ["W", "Finally, everyone is matched with a buddy, an experienced colleague who can answer everyday questions. For anything about pay, benefits or vacation, please contact me directly."]
      ],
      questions: [
        { q: "What is the ID badge used for?", options: ["Paying for lunch", "Entering the building and printing", "Parking", "Logging in to the laptop"], answer: 1 },
        { q: "What must new employees do before working in the warehouse?", options: ["Meet their buddy", "Pass a safety quiz", "Get a laptop", "Sign a contract"], answer: 1 },
        { q: "What happens if banking details are given after Wednesday?", options: ["The first pay may be late", "They will be paid by cheque", "They cannot start work", "They lose a vacation day"], answer: 0 },
        { q: "What is the role of the buddy?", options: ["To handle pay questions", "To answer everyday questions", "To run safety training", "To give ID badges"], answer: 1 },
        { q: "Who should employees contact about vacation?", options: ["Their buddy", "Their manager", "Sandra in HR", "The safety trainer"], answer: 2 }
      ]
    },
    {
      id: "l10", part: "Listening Part 4 – News item",
      title: "A heat warning in the city",
      script: [
        ["M", "Environment Canada has issued a heat warning for the region, starting tomorrow and lasting at least three days. Daytime temperatures are expected to reach thirty-four degrees, feeling closer to forty with the humidity."],
        ["M", "Overnight temperatures will stay above twenty-two degrees, giving little relief, especially for people in apartments without air conditioning."],
        ["M", "The city is opening eight cooling centres in libraries and community centres, which will stay open until eleven p.m. Public pools will also extend their hours."],
        ["M", "Health officials are asking residents to check on older neighbours, to drink water before feeling thirsty, and never to leave children or pets in parked cars, even for a few minutes."],
        ["M", "Outdoor workers are reminded that employers must provide water, shade and regular breaks during extreme heat."]
      ],
      questions: [
        { q: "How long is the heat warning expected to last?", options: ["One day", "At least three days", "One week", "Until the weekend only"], answer: 1 },
        { q: "Why are the nights a concern?", options: ["Storms are expected", "Temperatures stay high overnight", "Power will be cut", "Pools close early"], answer: 1 },
        { q: "Where are the cooling centres?", options: ["In shopping malls", "In libraries and community centres", "In schools", "At hospitals"], answer: 1 },
        { q: "What advice is given about drinking water?", options: ["Drink only when thirsty", "Drink before you feel thirsty", "Drink only bottled water", "Avoid cold water"], answer: 1 },
        { q: "What must employers provide for outdoor workers?", options: ["Extra pay", "Water, shade and breaks", "Air-conditioned cars", "A day off"], answer: 1 }
      ]
    },
    {
      id: "l11", part: "Listening Part 5 – Discussion",
      title: "Planning a school fundraiser",
      script: [
        ["W", "Okay, we need to raise five thousand dollars for the new playground. Any ideas?"],
        ["M", "A bake sale is easy, but last year we only made about six hundred dollars."],
        ["W2", "What about a fun run? Families get sponsors, and local businesses could donate prizes. A school near me raised eight thousand that way."],
        ["M", "I like it, but it needs a lot of volunteers, and we'd need permission from the city to use the park."],
        ["W", "We could hold it on the school field instead. Then we only need the principal's approval."],
        ["W2", "And we could still have the bake sale on the same day. People will be hungry after running!"],
        ["M", "Good idea. I'll ask the principal tomorrow, and I can contact the hardware store about prizes."],
        ["W", "Great. I'll make a sign-up sheet for volunteers."]
      ],
      questions: [
        { q: "What is the money for?", options: ["A school trip", "A new playground", "Library books", "Sports uniforms"], answer: 1 },
        { q: "Why is the man unsure about the fun run at first?", options: ["It raises little money", "It needs many volunteers and city permission", "Parents won't join", "It's too late in the year"], answer: 1 },
        { q: "How do they solve the permission problem?", options: ["Hold it on the school field", "Ask the mayor", "Cancel the run", "Hold it indoors"], answer: 0 },
        { q: "What is combined with the fun run?", options: ["A raffle", "A bake sale", "A concert", "A car wash"], answer: 1 },
        { q: "What will the first woman do?", options: ["Contact the hardware store", "Speak to the principal", "Make a volunteer sign-up sheet", "Bake cakes"], answer: 2 }
      ]
    },
    {
      id: "l12", part: "Listening Part 6 – Viewpoints",
      title: "Should cities ban gas-powered leaf blowers?",
      script: [
        ["M", "Several Canadian cities are considering bans on gas-powered leaf blowers. Supporters say the machines are extremely loud and polluting. One hour of use can produce as much pollution as driving a car hundreds of kilometres."],
        ["M", "Residents who work from home, as well as parents of young children, say the noise disturbs them for hours every week during spring and fall."],
        ["M", "However, landscaping companies warn that a sudden ban would be costly. Electric blowers have improved, but commercial models are expensive and their batteries often last less than an hour, which slows down large jobs."],
        ["M", "Some business owners also worry that higher costs will be passed on to customers, including seniors who rely on these services."],
        ["M", "A compromise used in some American cities is a gradual phase-out over several years, combined with rebates to help companies buy electric equipment."]
      ],
      questions: [
        { q: "Why do supporters want a ban?", options: ["Blowers are too expensive", "Blowers are noisy and polluting", "Blowers damage gardens", "Blowers cause accidents"], answer: 1 },
        { q: "Who is especially bothered by the noise?", options: ["Landscaping workers", "People working from home and parents of small children", "Tourists", "City officials"], answer: 1 },
        { q: "What is one problem with commercial electric blowers?", options: ["Their batteries run out quickly", "They are louder", "They are illegal", "They are heavier"], answer: 0 },
        { q: "Why are some business owners worried?", options: ["Customers may pay higher prices", "They will lose their licences", "Electric blowers are unavailable", "Workers will quit"], answer: 0 },
        { q: "What compromise is mentioned?", options: ["A ban only in summer", "A gradual phase-out with rebates", "Allowing blowers only on weekends", "Taxing gasoline"], answer: 1 }
      ]
    }
  ],

  writing: [
    { id: "w1", type: "Task 1 – Writing an email", minutes: 27, words: "150–200",
      prompt: "You recently moved into a rented apartment and the heating system is not working properly. Write an email to your landlord. In your email:\n• describe the problem\n• explain how it is affecting you and your family\n• say what you would like the landlord to do and by when" },
    { id: "w2", type: "Task 2 – Responding to survey questions", minutes: 26, words: "150–200",
      prompt: "Your city has money for ONE new project. Which do you prefer? Choose an option and explain your reasons.\nOption A: A large public swimming pool and fitness centre.\nOption B: More bicycle lanes across the city." },
    { id: "w3", type: "Task 1 – Writing an email", minutes: 27, words: "150–200",
      prompt: "A colleague helped you a lot during your first month at a new job. Write an email to your manager. In your email:\n• explain who the colleague is\n• describe how they helped you\n• suggest how the company could recognize their help" },
    { id: "w4", type: "Task 2 – Responding to survey questions", minutes: 26, words: "150–200",
      prompt: "Your company is deciding on a new policy for staff training. Choose an option and explain your reasons.\nOption A: All training is done online, at any time employees choose.\nOption B: Training is done in person, in small groups, once a month." },
    { id: "w5", type: "Task 1 – Writing an email", minutes: 27, words: "150–200",
      prompt: "You bought a ticket for a concert, but the event was cancelled at the last minute and you have not received a refund. Write an email to the ticket company. In your email:\n• give details of your purchase\n• explain what happened\n• say what you want them to do" },
    { id: "w6", type: "Task 2 – Responding to survey questions", minutes: 26, words: "150–200",
      prompt: "Your neighbourhood association is planning a summer event. Choose an option and explain your reasons.\nOption A: A street food festival with music.\nOption B: A community clean-up day followed by a picnic." },
    { id: "w7", type: "Task 1 – Writing an email", minutes: 27, words: "150–200",
      prompt: "Your friend is moving to your city next month and has asked for advice. Write an email to your friend. In your email:\n• recommend an area to live in\n• give advice about transportation\n• suggest something fun to do in the first weekend" },
    { id: "w8", type: "Task 2 – Responding to survey questions", minutes: 26, words: "150–200",
      prompt: "A local school is considering changing its timetable. Choose an option and explain your reasons.\nOption A: Start school one hour later in the morning.\nOption B: Keep the current start time but add a longer lunch break." }
  ],

  writingChecklist: [
    "Answered EVERY bullet point in the prompt (email) / clearly chose ONE option (survey)",
    "150–200 words",
    "Clear opening (greeting / purpose sentence) and closing",
    "Paragraphs: one main idea each",
    "Linking words: however, in addition, as a result, for example, therefore",
    "Polite, suitable tone for the reader (landlord, manager, friend)",
    "Specific details: dates, amounts, examples",
    "Varied sentences (some long, some short) and no repeated words",
    "Checked spelling, verb tenses and articles (a/an/the) in the last 3 minutes"
  ],

  writingTemplates: {
    email: "Dear [Name],\n\nI am writing to [purpose: inform / complain / request / thank]...\n\n[Bullet 1 – facts and details]\n\n[Bullet 2 – effect on you, with an example]\n\n[Bullet 3 – what you want + deadline]\n\nThank you for your attention to this matter. I look forward to hearing from you.\n\nSincerely / Best regards,\n[Your name]",
    survey: "In my opinion, Option [A/B] is the better choice for [who] for two main reasons.\n\nFirst, ... For example, ...\n\nSecond, ... As a result, ...\n\nAlthough Option [other] has some advantages, such as ..., I believe ...\n\nFor these reasons, I strongly support Option [A/B]."
  },

  speaking: [
    { task: 1, name: "Giving advice", prep: 30, speak: 90, prompts: [
      "A friend wants to start exercising but says they have no time. Give your friend advice.",
      "Your cousin is moving to Canada and is worried about the cold winters. Give advice.",
      "A colleague is nervous about giving a presentation next week. Give advice."] },
    { task: 2, name: "Talking about a personal experience", prep: 30, speak: 60, prompts: [
      "Talk about a time you learned an important lesson. What happened and what did you learn?",
      "Talk about a time you helped someone. What did you do and how did you feel?",
      "Describe a trip that did not go as planned. What happened?"] },
    { task: 3, name: "Describing a scene", prep: 30, speak: 60, prompts: [
      "(Imagine the picture) A busy farmers' market on a Saturday: a family buying vegetables, a man playing guitar, a child holding a balloon, a long line at a bakery stall. Describe the scene in detail.",
      "(Imagine the picture) A school playground after a snowstorm: children building a snowman, a teacher with a whistle, a boy who slipped on ice, parents waiting at the gate. Describe the scene.",
      "(Imagine the picture) An office kitchen: one person making coffee, two colleagues arguing about a dirty fridge, a birthday cake on the table, a sign saying 'Clean up after yourself'. Describe the scene."] },
    { task: 4, name: "Making predictions", prep: 30, speak: 60, prompts: [
      "Using the farmers' market scene from Task 3, predict what will probably happen next.",
      "Using the snowy playground scene, predict what will happen next.",
      "Using the office kitchen scene, predict what will happen next."] },
    { task: 5, name: "Comparing and persuading", prep: 60, speak: 60, prompts: [
      "Your family is choosing a car. Option 1: a small new hybrid ($32,000, great fuel economy, 4 seats). Option 2: a used minivan ($18,000, 7 seats, higher fuel cost). Choose one and persuade a family member who prefers the other.",
      "Your team is choosing a venue for an end-of-year event. Option 1: a downtown restaurant (formal, $60 per person). Option 2: a lakeside park with a barbecue ($20 per person, weather risk). Choose and persuade your manager.",
      "You are choosing an apartment. Option 1: downtown, small, near work, $2,100. Option 2: suburbs, two bedrooms, 50-minute commute, $1,700. Choose and persuade your partner."] },
    { task: 6, name: "Dealing with a difficult situation", prep: 60, speak: 60, prompts: [
      "Your manager asked you to work this Saturday, but you promised your child you would attend their football final. Choose: talk to your manager OR talk to your child. Explain your decision.",
      "Your close friend asked to borrow $2,000, but you are saving for a house deposit. Choose: speak to your friend OR to your spouse about it.",
      "A neighbour's dog barks every night and you cannot sleep. Choose: speak to the neighbour OR to the building manager."] },
    { task: 7, name: "Expressing opinions", prep: 30, speak: 90, prompts: [
      "Should public transit be free for everyone? Give your opinion with reasons.",
      "Is it better to rent or to buy a home in a big city? Explain your opinion.",
      "Should employees be allowed to work from home permanently? Give your opinion."] },
    { task: 8, name: "Describing an unusual situation", prep: 30, speak: 60, prompts: [
      "You are at a store and want to buy an unusual chair: it has three legs, one arm, and a built-in lamp. Call your friend who has never seen it and describe it.",
      "You found an unusual kitchen tool at a market: a long spoon with a small fan on top and a timer on the handle. Describe it to your partner on the phone.",
      "You see a strange bicycle in a shop window: it has a large basket in front, two seats side by side, and an umbrella attached. Describe it to a friend."] }
  ],

  speakingTips: [
    "Use the prep time to note 2–3 key points, not full sentences.",
    "Start with a direct answer, then give reasons with examples.",
    "Use linking words: first, also, on the other hand, that's why.",
    "Speak at a steady pace – it's fine to finish slightly early, not to stop mid-sentence.",
    "Task 5: name your choice, compare both options, and politely reject the other person's choice.",
    "Task 3: describe from the most important to the smallest details; use 'There is / There are', 'On the left / In the background'."
  ],

  vocab: [
    ["in addition", "also; used to add a point"],
    ["nevertheless", "despite that"],
    ["consequently", "as a result"],
    ["to address (a problem)", "to deal with"],
    ["inconvenience", "trouble or difficulty caused"],
    ["reimburse", "pay back money spent"],
    ["prompt (reply)", "quick, without delay"],
    ["to commute", "travel regularly to work"],
    ["eligible", "allowed / qualified"],
    ["to postpone", "to move to a later time"],
    ["outweigh", "be more important than"],
    ["drawback", "disadvantage"],
    ["to accommodate", "to provide for / make space for"],
    ["feasible", "possible and practical"],
    ["to advocate", "to publicly support"],
    ["substantial", "large in amount"],
    ["to undermine", "to weaken gradually"],
    ["mandatory", "required"],
    ["to anticipate", "to expect"],
    ["reluctant", "unwilling"],
    ["to cope with", "to manage a difficulty"],
    ["affordable", "not too expensive"],
    ["to commend", "to praise formally"],
    ["a compromise", "agreement where each side gives up something"],
    ["to clarify", "to make clearer"],
    ["deadline", "the latest time to finish something"],
    ["to resolve", "to solve / settle"],
    ["thorough", "complete, careful"],
    ["to be entitled to", "to have the right to"],
    ["on the other hand", "introduces an opposite point"]
  ]
};
