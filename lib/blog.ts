/*
 * Blog posts: typed objects, one per post. /blog/, /blog/[slug]/, the
 * sitemap and each post's JSON-LD (Article + FAQPage + BreadcrumbList) are
 * all generated from this array. Never create a page file per post.
 *
 * Body copy is a block array rather than an HTML or markdown string, so
 * headings render as real <h2>/<h3> tags and nothing goes through
 * dangerouslySetInnerHTML. Inside "p" and "ul" text, `[label](/path/)`
 * becomes a link: internal paths use next/link (keep the trailing slash),
 * external URLs open in a new tab.
 */

export type BlogContentBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogHeroImage {
  /** Local path, e.g. /images/blog/[slug]-hero.jpg (compressed Pexels download, under 150 KB). */
  src: string;
  alt: string;
  /** Pexels attribution is required on every hero image. */
  photographer: string;
  photographerUrl: string;
}

export interface BlogPost {
  slug: string;
  /** The H1. Contains the primary keyword and location. */
  title: string;
  /** Card excerpt on /blog/. */
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  /** YYYY-MM-DD, verified by web search at write time, never the system clock. */
  isoDate: string;
  /** "Month DD, YYYY" */
  dateDisplay: string;
  /** "Month DD, YYYY". Shown as "Last reviewed" under the author line when set. */
  reviewedDisplay?: string;
  heroImage: BlogHeroImage;
  content: BlogContentBlock[];
  /** Minimum 5. Also emitted as FAQPage JSON-LD. */
  faqs: BlogFaq[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "dark-gums-treatment-vashi",
    title: "Dark Gums Treatment in Vashi: What Causes Them and Whether Laser Is Worth It",
    excerpt:
      "Why some gums are naturally dark, when a dark patch deserves a closer look, and what laser depigmentation involves, costs and doesn't fix.",
    metaTitle: "Dark Gums Treatment in Vashi | Biolume Dental Care",
    metaDescription:
      "Dark gums treatment in Vashi: causes, laser depigmentation, cost and recovery, explained by Biolume Dental Care, Sector 19D. Book a gum check today.",
    isoDate: "2026-09-27",
    dateDisplay: "September 27, 2026",
    heroImage: {
      src: "/images/blog/dark-gums-treatment-vashi-hero.jpg",
      alt: "Smiling woman in soft natural light, for a guide to dark gums treatment and laser gum bleaching in Vashi",
      photographer: "Andrea Piacquadio",
      photographerUrl: "https://www.pexels.com/@olly",
    },
    content: [
      {
        type: "p",
        text: "You notice it first in a photo: you're laughing, and the gum above your front teeth looks brown, almost black. At Biolume Dental Care in Sector 19D, Vashi, it's a common quiet question at check-ups, and usually nothing is wrong. Here's what causes dark gums, and what dark gums treatment in Vashi actually involves if you decide you want it at all.",
      },
      {
        type: "h2",
        text: "What Causes Black Gums?",
      },
      {
        type: "p",
        text: "Gums are the one part of a smile nobody thinks about until a group photo puts them in the spotlight. When they do look dark, the reason is almost always melanin, the same pigment that gives your skin its colour.",
      },
      {
        type: "p",
        text: "Some people simply make more of it in their gum tissue. It's usually inherited, it often runs in families, and it tends to show as an even brown band along the front gums. Dentists call this physiological pigmentation, which is a formal way of saying it's normal.",
      },
      {
        type: "p",
        text: "A [clinical study on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC10746736/) describes it as a genetic trait in some populations, caused by pigment-producing cells in the gum's outer layer.",
      },
      {
        type: "p",
        text: "A few other causes are less common, and they matter because they change the advice:",
      },
      {
        type: "ul",
        items: [
          "Smoking. Tobacco can prompt the gums to produce more pigment, often on the front gums. Dentists call this smoker's melanosis.",
          "Certain long-term medicines. Some can darken the gums over time, so your dentist will ask what you take.",
          "Old metal fillings. Silver amalgam can leave a small grey or blue mark on the gum right next to it.",
          "A sudden change. A patch that appears out of nowhere, grows, or looks different from the rest is not something to bleach. It needs an examination first.",
        ],
      },
      {
        type: "p",
        text: "The first group, inherited pigment, is by far the most common. It isn't harmful, and treating it is a purely cosmetic choice.",
      },
      {
        type: "h2",
        text: "How Gum Depigmentation in Vashi Works",
      },
      {
        type: "p",
        text: "Gum depigmentation removes a very thin top layer of gum, the layer that holds the pigment. New, lighter tissue grows back in its place.",
      },
      {
        type: "p",
        text: "You'll also see it sold as laser gum bleaching, but nothing is actually bleached. The coloured layer is taken away and your gum replaces it.",
      },
      {
        type: "p",
        text: "At Biolume Dental Care, Dr. Dishani Chordia, BDS, does this with a soft-tissue laser. She holds Fellowship training in laser dentistry and does the procedure herself. It's one of several treatments covered on our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/), which explains where a laser genuinely helps and where it doesn't.",
      },
      {
        type: "h3",
        text: "1. A gum check first",
      },
      {
        type: "p",
        text: "Your gums need to be healthy before anything cosmetic happens. If there's bleeding or inflammation, that gets sorted out first.",
      },
      {
        type: "h3",
        text: "2. Numbing",
      },
      {
        type: "p",
        text: "The area is numbed with a local anaesthetic. Most people feel warmth or light pressure, nothing sharp.",
      },
      {
        type: "h3",
        text: "3. The laser pass",
      },
      {
        type: "p",
        text: "The laser removes the pigmented layer across the visible gum line. For one arch, this usually takes somewhere between 20 minutes and an hour.",
      },
      {
        type: "h3",
        text: "4. Healing",
      },
      {
        type: "p",
        text: "For the first few days, the treated gum looks pale and feels tender. New pink tissue fills in over one to two weeks. Stick to soft, lukewarm food for the first day, and skip anything spicy until it settles.",
      },
      {
        type: "p",
        text: "Here's our honest view on laser versus the older scalpel method. In one [split-mouth study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10746736/), the laser side bled less and showed less colour returning over nine months. Pain scores were about the same for both.",
      },
      {
        type: "p",
        text: "[Other researchers](https://pmc.ncbi.nlm.nih.gov/articles/PMC12487293/) note that the final look is much the same either way. The laser's real advantage is a cleaner, quicker appointment with less bleeding. It's a better tool for the job, not a different result.",
      },
      {
        type: "h2",
        text: "Gum Depigmentation Cost in Navi Mumbai",
      },
      {
        type: "p",
        text: "Across India, laser gum depigmentation typically costs somewhere between ₹5,000 and ₹15,000, based on [published clinic pricing](https://dentalarchindia.com/gum-depigmentation-treatment/). Where you land depends on how much of the gum is pigmented and how deep it sits. Treating one arch costs less than treating both.",
      },
      {
        type: "p",
        text: "The exact cost varies from patient to patient. Dr. Chordia will confirm yours after the consultation at Biolume Dental Care, once she has actually seen your gums. Because it's a cosmetic procedure, insurance generally won't cover it.",
      },
      {
        type: "h2",
        text: "Is Dark Gums Treatment Worth It for You?",
      },
      {
        type: "p",
        text: "It's worth considering if the colour bothers you when you smile, talk or look at photos, and your gums are otherwise healthy.",
      },
      {
        type: "p",
        text: "If your gums have always been dark and it doesn't bother you, you don't need treatment. It's a cosmetic choice, not a health one.",
      },
      {
        type: "p",
        text: "If you smoke and plan to keep smoking, the colour tends to come back, so it may not be worth doing yet. And a dark patch that appears suddenly is different: get that checked, don't bleach it.",
      },
      {
        type: "p",
        text: "If you're already thinking about a bigger change to your smile, gum colour and gum shape can be planned together. Our [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/) explains how that planning works at our Vashi clinic.",
      },
      {
        type: "p",
        text: "Not sure which kind of pigmentation you have? That's a normal question to bring to a check-up. It takes a few minutes to look, and you'll leave knowing whether there's anything to decide at all.",
      },
    ],
    faqs: [
      {
        q: "Is gum depigmentation permanent?",
        a: "It's long-lasting, but it isn't always permanent. Because the pigment is often inherited, some colour can slowly return over the years, and it tends to come back sooner in people who smoke. If it does return, a short touch-up session is usually enough.",
      },
      {
        q: "Does laser gum depigmentation hurt?",
        a: "The gum is numbed first, so most people feel warmth or light pressure during the procedure rather than pain. Afterwards, the area feels tender for a few days. Soft food and gentle brushing make that period much easier.",
      },
      {
        q: "How long does it take for the gums to heal?",
        a: "The treated gum looks pale for the first few days, and new pink tissue fills in over roughly one to two weeks. You can usually eat and talk normally straight after the appointment, just with softer food at first.",
      },
      {
        q: "Are dark gums a sign of gum disease?",
        a: "Usually not. Most dark gums are inherited pigment and completely normal. Gum disease tends to show as red, swollen or bleeding gums instead. A dark patch that is new, growing or uneven should be examined before any cosmetic treatment is considered.",
      },
      {
        q: "Can I get laser gum bleaching if I smoke?",
        a: "You can, but the pigment is likely to return faster while you keep smoking. If you're planning to quit, it usually makes sense to wait until you have, so the result lasts longer.",
      },
      {
        q: "What does gum depigmentation cost in Vashi?",
        a: "Across India, laser gum depigmentation typically falls between ₹5,000 and ₹15,000. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation at our Sector 19D clinic.",
      },
    ],
  },
  {
    slug: "dental-anxiety-dentist-vashi",
    title: "Nervous About the Dentist? How to Pick a Dentist in Vashi Who Takes It Slow",
    excerpt:
      "Dental anxiety is common and fixable. What to ask before you book, what a calm first visit looks like, and when waiting is fine and when it isn't.",
    metaTitle: "Dental Anxiety in Vashi: Finding a Gentle Dentist | Biolume",
    metaDescription:
      "Nervous about the dentist? Here's how to find a calm, unhurried visit for dental anxiety in Vashi, Sector 19D. Dr. Chordia at Biolume explains. Book today.",
    isoDate: "2026-10-01",
    dateDisplay: "October 1, 2026",
    heroImage: {
      src: "/images/blog/dental-anxiety-dentist-vashi-hero.jpg",
      alt: "Thoughtful patient waiting in a dental chair, for a guide to dental anxiety and gentle dentists in Vashi",
      photographer: "Andrea Piacquadio",
      photographerUrl: "https://www.pexels.com/@olly",
    },
    content: [
      {
        type: "p",
        text: "You booked the appointment two weeks ago. Now it's tomorrow, and you're checking whether you can move it. If that's you, you're in good company. At Biolume Dental Care in Sector 19D, Vashi, a lot of adults walk in nervous. Dental anxiety in Vashi is common, it's not a character flaw, and the right dentist makes it much smaller.",
      },
      {
        type: "h2",
        text: "Why Being Nervous About the Dentist Is So Common",
      },
      {
        type: "p",
        text: "Most dental fear comes from a few specific things. The sound of the drill. The feeling of being flat on your back, unable to talk. An old experience, usually from childhood, where something hurt or nobody explained what was happening.",
      },
      {
        type: "p",
        text: "Notice that none of these are really about teeth. They're about control. You can't see what's going on, you can't speak, and you don't know what comes next.",
      },
      {
        type: "p",
        text: "That's useful, because control is something a good dentist can hand back to you. The [NHS inform guide to coping with a fear of the dentist](https://www.nhsinform.scot/healthy-living/dental-health/visiting-the-dentist/coping-with-a-fear-of-the-dentist/) says the same thing: tell your dentist how you feel, and work out the visit together.",
      },
      {
        type: "h2",
        text: "What to Ask Before You Book a Gentle Dentist in Vashi",
      },
      {
        type: "p",
        text: "You can learn a lot from one phone call or message, before you ever sit in the chair. Here are the questions worth asking any clinic, ours included:",
      },
      {
        type: "ul",
        items: [
          "Can my first visit be just a conversation and a look, with no treatment?",
          "Will you explain what you're about to do before you do it?",
          "Can we agree a signal so I can stop you at any point?",
          "Can I see what you're seeing, on a screen or in a mirror?",
          "Is there enough time booked that nobody will rush me?",
        ],
      },
      {
        type: "p",
        text: "The answers matter, but so does the tone. If the person on the other end sounds relaxed and gives you a straight answer, that's a good sign. If you get a sales pitch, that's not.",
      },
      {
        type: "h2",
        text: "What a Calm First Visit Looks Like",
      },
      {
        type: "p",
        text: "At Biolume, Dr. Dishani Chordia, BDS, starts every first visit by talking. You tell her what worries you, what you've had done before, and what you'd like to avoid. Nothing starts until you've said yes.",
      },
      {
        type: "p",
        text: "Then comes the look. We use an intraoral camera and digital X-rays, so you see what we see. Many people find that the unknown is scarier than the actual problem, and being shown a clear picture takes some of the fear away.",
      },
      {
        type: "p",
        text: "After that, you get a plan in plain words. What needs doing, what can wait, and roughly how long it will take. You decide what happens next. Plenty of people leave the first visit having done nothing but talk and get checked, and that's a perfectly good start.",
      },
      {
        type: "h3",
        text: "Small things that help on the day",
      },
      {
        type: "ul",
        items: [
          "Book a time when you're not rushing from work. A calm morning beats a stressed evening.",
          "Eat something first. An empty stomach makes nerves feel worse.",
          "Slow your breathing: in for four, out for six. It sounds too simple, and it works.",
          "Tell the dentist you're nervous. Most people hide it, and it just makes the visit harder.",
        ],
      },
      {
        type: "h2",
        text: "Does Laser Dentistry Help With Dental Fear?",
      },
      {
        type: "p",
        text: "For some treatments, yes, and it's worth knowing why. Laser treatment can mean less bleeding and faster healing, often without stitches, for suitable cases. For a nervous patient, a shorter, cleaner procedure can feel less daunting.",
      },
      {
        type: "p",
        text: "It won't take the fear away by itself, and it doesn't suit every problem. Many treatments still use conventional instruments. Our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) is straight about where a laser helps and where it doesn't, so you can ask about it at your first visit.",
      },
      {
        type: "h2",
        text: "When Fear Is Fine to Wait on, and When It Isn't",
      },
      {
        type: "p",
        text: "Here's the honest part. If you have no pain, nothing looks wrong, and you had a check-up in the last year, you don't need to rush in. Waiting a few weeks until you feel ready is fine.",
      },
      {
        type: "p",
        text: "But some things shouldn't wait for courage. Swelling in the face or gums, pain that keeps you awake, a tooth that's cracked or loose, or a bad taste that won't go. Fear makes small problems bigger, because a small filling is a much easier visit than a root canal. If any of these sound familiar, call and tell us you're nervous. We'd rather see you early.",
      },
      {
        type: "p",
        text: "If it's been years since your last visit, nobody at the clinic will lecture you. It's a common story, and the useful part is where you go from here. Our [contact page](/contact/) has the address, hours and a booking form, so you can write to us first if talking feels like too much.",
      },
      {
        type: "p",
        text: "You can also read what an [American Dental Association page on dental anxiety](https://www.mouthhealthy.org/all-topics-a-z/anxiety) suggests. Its advice matches ours: ask questions, agree a stop signal, and never feel embarrassed about being scared.",
      },
      {
        type: "p",
        text: "Looking at a gum or smile concern but not sure it's worth a visit? Our guide on [dark gums treatment in Vashi](/blog/dark-gums-treatment-vashi/) shows how we explain a decision honestly, including the cases where we say you don't need treatment.",
      },
    ],
    faqs: [
      {
        q: "Is it normal to be scared of the dentist?",
        a: "Yes. Dental anxiety is very common among adults, and it usually comes from a past bad experience, the sound of the drill, or not knowing what to expect. Telling your dentist you're nervous is the most useful first step.",
      },
      {
        q: "How do I find a gentle dentist in Vashi?",
        a: "Ask before you book. Check whether the clinic will let a first visit be a conversation only, whether they explain each step, and whether you can agree a stop signal. A calm, direct answer on the phone is a good sign.",
      },
      {
        q: "Can I just talk to the dentist at my first visit?",
        a: "Yes. At Biolume Dental Care, a first visit can be a conversation and a gentle check, with no treatment started until you're ready. You decide what happens next.",
      },
      {
        q: "Is a dental check-up painful?",
        a: "A routine check-up is a look and a gentle examination, and most people feel pressure at most. If something needs treatment, it's discussed first, and numbing is used where it's needed.",
      },
      {
        q: "How can I calm down before a dental appointment?",
        a: "Slow your breathing, eat beforehand, and pick a time when you're not rushed. Tell the dentist you're nervous and agree a signal to pause. These small steps make a bigger difference than most people expect.",
      },
      {
        q: "What if I haven't been to a dentist in years?",
        a: "Come as you are. There's no lecture. A first visit after a long gap is mostly a check and a plan, so you know what needs attention and what can wait. The earlier you come, the simpler the treatment usually is.",
      },
    ],
  },
  {
    slug: "implant-planning-3d-scan-vashi",
    title: "Before the Implant: What Your 3D Scan Shows, and What Happens Next",
    excerpt:
      "What an implant planning visit in Vashi actually involves: the 3D scan, what Dr. Chordia checks on screen, the three possible outcomes, and what to ask.",
    metaTitle: "Dental Implant Planning in Vashi: The 3D Scan | Biolume",
    metaDescription:
      "Wondering what happens before a dental implant? See what a 3D scan shows, what planning involves and what to ask at Biolume Dental Care, Vashi. Book a visit.",
    isoDate: "2026-10-06",
    dateDisplay: "October 6, 2026",
    heroImage: {
      src: "/images/blog/implant-planning-3d-scan-vashi-hero.jpg",
      alt: "Dental X-ray on a monitor during dental implant planning in Vashi, Navi Mumbai",
      photographer: "Polina Zimmerman",
      photographerUrl: "https://www.pexels.com/@polina-zimmerman",
    },
    content: [
      {
        type: "p",
        text: "Most people picture an implant as the surgery. The part that decides how it goes happens earlier, at a desk, looking at a screen. Dental implant planning in Vashi starts with a 3D scan of your jaw, and at Biolume Dental Care in Sector 19D, you look at that scan together with Dr. Dishani Chordia before anything is booked. Here's what that visit involves.",
      },
      {
        type: "h2",
        text: "Why Implant Planning Comes Before the Implant",
      },
      {
        type: "p",
        text: "An implant sits inside bone, so the question is never just where the gap is. It's how much bone is there, how dense it is, and what runs through it. A normal dental X-ray is flat. It can show how tall the bone is, but not how wide.",
      },
      {
        type: "p",
        text: "A 3D scan fills that in. The dentist can then pick the size, angle and position of the implant on screen, instead of finding out mid-procedure. That's the whole point of planning: fewer surprises for you, and fewer decisions made on the day.",
      },
      {
        type: "h2",
        text: "What a 3D Scan for Dental Implants Actually Is",
      },
      {
        type: "p",
        text: "The scan is called CBCT, short for cone-beam computed tomography. You stand or sit still while a machine rotates once around your head. It takes under a minute, and nothing touches you. The images are stitched into a 3D model of your jaw that can be turned and sliced on screen.",
      },
      {
        type: "p",
        text: "It's an X-ray technique, so it isn't used casually. The [FDA's page on dental cone-beam CT](https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/dental-cone-beam-computed-tomography) notes that dental X-ray exams, CBCT included, should be done only when they're needed to diagnose or plan treatment. Implant planning is one of the clearest cases where that's true.",
      },
      {
        type: "h2",
        text: "What Dr. Chordia Checks on Screen",
      },
      {
        type: "p",
        text: "Once the model is up, you see it too. Dr. Chordia, who holds Fellowships in Dental Implants and Laser Dentistry, walks through the same short list each time:",
      },
      {
        type: "ul",
        items: [
          "Bone width and height at the gap, measured in millimetres, so the implant size fits the bone you have.",
          "Bone density, which affects how the implant is placed and how long healing may take.",
          "The nerve canal in the lower jaw, so the implant stays a safe distance from it.",
          "The sinus floor in the upper jaw, which limits how long an implant can be in some spots.",
          "Neighbouring teeth and any leftover root pieces at the site.",
        ],
      },
      {
        type: "p",
        text: "You don't need to understand every grey shape. Ask her to point at the bone, then at the nerve, and the picture makes sense quickly. People tend to relax once they can see the plan instead of imagining it.",
      },
      {
        type: "h2",
        text: "Do I Need a Bone Graft Before a Dental Implant?",
      },
      {
        type: "p",
        text: "This is the question most people carry into the room, and the scan answers it. If the bone is wide and dense enough, you may not need one. If it's thin, a graft adds bone first, and that means more time before the implant itself.",
      },
      {
        type: "p",
        text: "A graft isn't a failure of anything. Bone often shrinks after a tooth has been missing for a while, so a gap that's years old is more likely to need support than a recent one. Knowing that at the planning stage is far better than discovering it halfway through.",
      },
      {
        type: "h2",
        text: "The Three Outcomes of an Implant Consultation in Vashi",
      },
      {
        type: "p",
        text: "After the scan and the exam, you'll land in one of three places. All three are normal.",
      },
      {
        type: "h3",
        text: "1. You're ready to go ahead",
      },
      {
        type: "p",
        text: "The bone is suitable and your gums and general health are in good shape. You get a plan with the stages, the rough timeline and what each visit involves. Nothing is booked until you agree.",
      },
      {
        type: "h3",
        text: "2. Something needs sorting first",
      },
      {
        type: "p",
        text: "That could be a bone graft, gum treatment, or a tooth that needs to come out or be saved. Conditions like active gum disease, uncontrolled diabetes and heavy smoking all affect how an implant heals, so they get dealt with first. It adds a step, but it protects the result.",
      },
      {
        type: "h3",
        text: "3. An implant isn't the right choice right now",
      },
      {
        type: "p",
        text: "Sometimes a bridge or a partial denture suits you better, and sometimes it's simply too early, for example in a teenager whose jaw is still growing. If that's the case, Dr. Chordia will say so and explain why. An honest \"not yet\" is part of good planning, and it costs you less than a rushed yes.",
      },
      {
        type: "h2",
        text: "What to Bring and What to Ask",
      },
      {
        type: "p",
        text: "You don't need to prepare much. A little homework makes the visit more useful:",
      },
      {
        type: "ul",
        items: [
          "Bring any old dental X-rays or reports, and a list of your medicines.",
          "Mention diabetes, blood pressure, smoking or any blood thinners. They change the plan.",
          "Ask how many visits there will be, and how long healing usually takes.",
          "Ask what happens if the bone turns out to be thin.",
          "Ask what the crown will look like and when you'd get it.",
          "Ask what you can't eat, and for how long, after placement.",
        ],
      },
      {
        type: "p",
        text: "Cost depends on the number of implants and whether anything else is needed first, so it's settled at the consultation once the scan has been read. Nobody can quote it fairly before that.",
      },
      {
        type: "h2",
        text: "Where This Fits in the Whole Treatment",
      },
      {
        type: "p",
        text: "Planning is stage one of four: scan and plan, placement, healing, then the crown. Placement is done under local anaesthesia, and healing takes a few months while bone grows around the implant. Our [dental implants page](/services/dental-implants-vashi-navi-mumbai/) covers the whole sequence, and the [American Dental Association's implant overview](https://www.mouthhealthy.org/all-topics-a-z/implants) explains the same process in general terms.",
      },
      {
        type: "p",
        text: "Laser plays a small supporting role at certain points, such as shaping gum tissue around the site. It isn't the main event, and it's only used where it helps. You can read where on our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/).",
      },
      {
        type: "p",
        text: "If the idea of any of this makes you tense, you're not the only one. Our piece on [choosing a dentist in Vashi when you're nervous](/blog/dental-anxiety-dentist-vashi/) lists what to ask before you book, and a planning visit is a good low-pressure place to start, because nothing is done to you.",
      },
      {
        type: "h2",
        text: "Book an Implant Planning Visit in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book a consultation, and bring your questions.",
      },
    ],
    faqs: [
      {
        q: "What is a 3D scan for dental implants?",
        a: "It's a CBCT scan, where a machine rotates once around your head and builds a 3D model of your jaw. It takes under a minute and shows bone width, density, nerves and the sinus, so the implant can be planned precisely.",
      },
      {
        q: "Is a CBCT scan before a dental implant necessary?",
        a: "For implant planning it's the standard way to see what a flat X-ray can't, such as how wide the bone is and where the nerve runs. Your dentist will confirm whether it's needed in your case.",
      },
      {
        q: "Do I need a bone graft before a dental implant?",
        a: "Not always. If your bone is wide and dense enough at the gap, you may not need one. The 3D scan shows this, and if a graft is needed, Dr. Chordia explains the options and the extra time.",
      },
      {
        q: "How long does it take before a dental implant is placed?",
        a: "If the planning visit shows everything is suitable, placement can be scheduled soon after. If a graft or gum treatment comes first, that adds healing time. You get a realistic timeline at the consultation.",
      },
      {
        q: "What happens at an implant consultation in Vashi?",
        a: "You have an exam, a review of your dental and medical history, and a 3D scan if it's needed. Then you look at the scan with Dr. Chordia and get a plan in plain words. No treatment starts until you agree.",
      },
      {
        q: "Can everyone get dental implants?",
        a: "No. Active gum disease, uncontrolled diabetes, heavy smoking and a jaw that's still growing all affect suitability. Some of these can be treated first. If an implant isn't right for you, you'll be told why and what the alternatives are.",
      },
    ],
  },
  {
    slug: "cosmetic-dentist-vashi-whitening-bonding-veneers",
    title:
      "Cosmetic Dentist in Vashi: Whitening, Bonding or Veneers, Which One Fits What You See?",
    excerpt:
      "Start from what bothers you in the mirror, colour, a chip or the shape, and see whether whitening, bonding or veneers fits. A guide from a cosmetic dentist in Vashi.",
    metaTitle: "Cosmetic Dentist in Vashi: Which Fix? | Biolume Dental Care",
    metaDescription:
      "Not sure if you need whitening, bonding or veneers? Dr. Dishani Chordia explains how to choose at Biolume Dental Care, Vashi. Book a consultation.",
    isoDate: "2026-10-11",
    dateDisplay: "October 11, 2026",
    heroImage: {
      src: "/images/blog/cosmetic-dentist-vashi-whitening-bonding-veneers-hero.jpg",
      alt: "Young woman smiling outdoors, cosmetic dentist in Vashi, Navi Mumbai",
      photographer: "Min An",
      photographerUrl: "https://www.pexels.com/@minan1398",
    },
    content: [
      {
        type: "p",
        text: "You catch your smile in a photo and something is off. Maybe the colour, a chipped edge, or the shape of one tooth. Most people searching for a cosmetic dentist in Vashi already know what bothers them. What they don't know is which fix matches it. Here's how Dr. Dishani Chordia at Biolume Dental Care in Sector 19D sorts it out.",
      },
      {
        type: "h2",
        text: "Start With What You See, Not the Treatment",
      },
      {
        type: "p",
        text: "Whitening, bonding and veneers get compared as if they were rivals. They aren't. Each one solves a different problem, so the useful question is what exactly bothers you.",
      },
      {
        type: "ul",
        items: [
          "Your teeth look yellow or dull, but their shape is fine: that's a colour problem.",
          "You have a small chip, a little gap or one uneven edge: that's a repair problem.",
          "Several front teeth are worn, misshapen or stained in a way that won't lift: that's a design problem.",
        ],
      },
      {
        type: "p",
        text: "Colour points to whitening, repair points to bonding, and design points to veneers. Plenty of people have more than one of these, which is where the order of treatment starts to matter.",
      },
      {
        type: "h2",
        text: "Whitening vs Veneers in Vashi: When Colour Is the Only Issue",
      },
      {
        type: "p",
        text: "If your teeth are healthy and simply darker than you'd like, whitening is usually the first thing to try. It changes the shade of natural tooth and leaves the shape alone. It's also the gentlest option, because nothing is cut away.",
      },
      {
        type: "p",
        text: "There's one catch. Whitening only works on natural enamel. Fillings, crowns and veneers don't change colour, so a whitened smile can end up with a few teeth that no longer match. That's worth knowing before you start, not after.",
      },
      {
        type: "p",
        text: "Some stains also sit inside the tooth rather than on it, often after a root canal or from medicines taken in childhood. Those respond differently, and a quick exam tells you which kind you have. A veneer is rarely the right answer to a colour problem that whitening hasn't been tried on.",
      },
      {
        type: "p",
        text: "Expect some sensitivity to cold during whitening. It usually settles within a day or two. If your teeth already zing at cold water, say so at the start, because it changes how the whitening is done and how strong it is.",
      },
      {
        type: "h2",
        text: "Composite Bonding vs Veneers in Navi Mumbai: Fixing Small Flaws",
      },
      {
        type: "p",
        text: "Bonding uses tooth-coloured resin that is shaped onto the tooth and set with a light. It's done in one visit, and often needs little or no drilling. For a chipped corner or a small gap, it's a sensible, conservative choice.",
      },
      {
        type: "p",
        text: "The trade-off is durability. Resin can chip and pick up stains over time, especially with tea, coffee or turmeric in your routine, and it may need touching up. If you grind your teeth at night, mention it, because grinding is hard on bonding.",
      },
      {
        type: "p",
        text: "Veneers are thin shells, usually porcelain, made in a lab and fixed to the front of the tooth. They resist stains better and many last a decade or more with care. The cost is that some enamel is usually shaved away first, and that part can't be undone. The [American Dental Association's veneers page](https://www.mouthhealthy.org/all-topics-a-z/veneers) explains the same trade-off in general terms.",
      },
      {
        type: "p",
        text: "Day to day, both need ordinary care. Brush twice a day, floss, and go easy on ice, pen caps and fingernails. Bonded and veneered teeth can chip like natural ones, and a night guard is worth considering if you clench. Keep your six-month check-ups, because that's when small edge problems get spotted early and fixed before they grow.",
      },
      {
        type: "p",
        text: "Neither option is a one-time purchase you forget about. Think of both as work that needs a little looking after, the way a good watch does. That's a fair thing to ask any clinic before you commit: what will upkeep look like in year three?",
      },
      {
        type: "h2",
        text: "Whitening Before Bonding or Veneers: Why the Order Matters",
      },
      {
        type: "p",
        text: "If you want more than one of these, whitening comes first. Bonding resin and veneers are matched to the shade of your teeth on the day. Whiten afterwards and your natural teeth lighten while the new work stays put.",
      },
      {
        type: "p",
        text: "So the usual sequence is whitening, a short wait for the shade to settle, then bonding or veneers matched to the new colour. Gum shape counts too. If one tooth looks short because of an uneven gum line, reshaping it with a laser can come before any of this. Our [dark gums guide](/blog/dark-gums-treatment-vashi/) shows what laser work on gums involves.",
      },
      {
        type: "h2",
        text: "When None of These Is the Right Move",
      },
      {
        type: "p",
        text: "Sometimes the honest advice is to fix something else first. Active gum disease, untreated decay and sensitive teeth all need attention before anything cosmetic. Cosmetic work placed over a weak foundation won't hold up.",
      },
      {
        type: "p",
        text: "If your teeth are crooked rather than discoloured, braces or aligners may suit you better than covering the problem. And if you only need a clean, a professional scale and polish can lift surface stains enough that you won't need whitening at all. Dr. Chordia will tell you if that's the case.",
      },
      {
        type: "h2",
        text: "What a Cosmetic Consultation at Biolume Looks Like",
      },
      {
        type: "p",
        text: "You start by saying what you don't like, in your own words. Dr. Chordia examines your teeth and gums, takes photographs, and explains which option fits and in what order. You see what we see, using an intraoral camera, so the advice isn't abstract.",
      },
      {
        type: "p",
        text: "Nothing starts until you agree. Cost depends on how many teeth are involved and which treatment suits them, so it's confirmed after the consultation. When several treatments are combined, our [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/) explains how they're planned together, including the digital preview.",
      },
      {
        type: "p",
        text: "A tip for the visit: bring a photo of a smile you like, or a picture of yourself from a few years back. It tells the dentist more than adjectives do.",
      },
      {
        type: "h2",
        text: "Book a Cosmetic Dentist Visit in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book a consultation, and tell us what you'd like to change.",
      },
    ],
    faqs: [
      {
        q: "Which is better, teeth whitening or veneers?",
        a: "They solve different problems. Whitening changes the colour of natural teeth and removes nothing. Veneers change colour, shape and size, but need some enamel removed. If colour is the only issue, whitening usually comes first.",
      },
      {
        q: "Is composite bonding or veneers better for a chipped tooth?",
        a: "For a small chip, bonding is usually the conservative choice and is done in one visit. For several worn or damaged front teeth, veneers can give a more durable result. The exam decides.",
      },
      {
        q: "Should I whiten my teeth before getting veneers or bonding?",
        a: "Yes, in most cases. Veneers and bonding are colour-matched to the shade you have at the time and don't change colour with whitening. Whiten first, let the shade settle, then match the new work to it.",
      },
      {
        q: "How long do veneers last?",
        a: "Many last a decade or more with good care, though it varies by person. Habits such as grinding, biting hard objects and skipping check-ups shorten their life.",
      },
      {
        q: "Can bonded teeth or veneers be whitened?",
        a: "No. Whitening only works on natural enamel, so bonding, veneers, crowns and fillings keep their original shade. This is why whitening comes before other cosmetic work.",
      },
      {
        q: "Where can I find a cosmetic dentist near me in Vashi?",
        a: "Biolume Dental Care is in Sector 19D, Palm Beach Road, Vashi, with Dr. Dishani Chordia leading cosmetic and laser care. Book a consultation through the contact page and bring photos of what you'd like to change.",
      },
      {
        q: "What does cosmetic dentistry cost in Navi Mumbai?",
        a: "It depends on the treatment and the number of teeth. Whitening, bonding and veneers differ widely, so the exact cost varies from patient to patient and Dr. Chordia confirms it after the consultation.",
      },
    ],
  },
  {
    slug: "frenectomy-tongue-tie-lip-tie-vashi",
    title:
      "Tongue Tie or Lip Tie? What a Frenectomy in Vashi Involves, and Who Really Needs One",
    excerpt:
      "Not every tongue tie or lip tie needs treatment. Here is how to tell, what a laser frenectomy in Vashi involves, and what healing looks like for babies, children and adults.",
    metaTitle: "Frenectomy in Vashi: Tongue and Lip Tie | Biolume",
    metaDescription:
      "Wondering if you or your child needs a frenectomy in Vashi? Dr. Dishani Chordia explains laser tongue and lip tie release at Biolume. Book a visit.",
    isoDate: "2026-10-21",
    dateDisplay: "October 21, 2026",
    heroImage: {
      src: "/images/blog/frenectomy-tongue-tie-lip-tie-vashi-hero.jpg",
      alt: "Mother holding a smiling baby by a window, frenectomy in Vashi, Navi Mumbai",
      photographer: "Mohamad Mekawi",
      photographerUrl: "https://www.pexels.com/@mohamad-mekawi-74909946",
    },
    content: [
      {
        type: "p",
        text: "Your baby keeps slipping off the latch. Or your five-year-old can't lick an ice cream cone properly. Or you've never been able to stick your own tongue out very far. Most people searching for a frenectomy in Vashi are describing something like this. Dr. Dishani Chordia at Biolume Dental Care in Sector 19D explains what tongue and lip ties are, and who needs them released.",
      },
      {
        type: "h2",
        text: "What a Frenulum Is, and What Tongue Tie and Lip Tie Mean",
      },
      {
        type: "p",
        text: "A frenulum is a small fold of tissue that anchors one part of your mouth to another. You have one under your tongue and one between your upper lip and your gum. Everyone does, and most are perfectly fine.",
      },
      {
        type: "p",
        text: "A tongue tie means the fold under the tongue is short or tight, so the tongue can't move as freely as it should. A lip tie means the fold under the upper lip is thick or low, and holds the lip close to the gum. A frenectomy is the small procedure that releases one of these folds.",
      },
      {
        type: "p",
        text: "Having a tight-looking frenulum is not the same as having a problem. What matters is whether it gets in the way of feeding, speech, eating or your teeth and gums.",
      },
      {
        type: "h2",
        text: "Lip Tie Treatment for Babies and Children: Who Needs One",
      },
      {
        type: "p",
        text: "In newborns, the usual reason to look at a tie is trouble with feeding. That can mean a shallow latch, clicking sounds, long feeds, or a baby who stays hungry. The NHS is clear that [not every tongue tie needs treatment](https://www.nhs.uk/best-start-in-life/baby/feeding-your-baby/breastfeeding/breastfeeding-challenges/tongue-tie/), because some babies feed well despite one.",
      },
      {
        type: "p",
        text: "So the first step for a baby is a feeding assessment, not a procedure. A lactation consultant or paediatrician can tell you whether the tie is actually the cause. Many feeding problems turn out to be positioning issues that are fixed without any cutting.",
      },
      {
        type: "p",
        text: "In older children, the signs shift. A parent might notice a child who struggles to say certain sounds, can't lift the tongue to the roof of the mouth, or avoids foods that need a lot of tongue movement. A lip tie can show up as a gap between the front teeth or gum that looks pulled when the lip lifts.",
      },
      {
        type: "p",
        text: "If you're worried, bring your child in for a look. Dr. Chordia will tell you whether the tie matters, whether it can wait, or whether a speech therapist or paediatric specialist should see your child first.",
      },
      {
        type: "h2",
        text: "Tongue Tie in Adults: Yes, It Happens",
      },
      {
        type: "p",
        text: "Plenty of adults have a tongue tie that was never noticed. Many have simply adapted. You might find it hard to clean food from your back teeth with your tongue, or feel your tongue pulling when you try to reach the roof of your mouth.",
      },
      {
        type: "p",
        text: "A tight lip frenulum in an adult can sit right against the gum between the upper front teeth. It can make brushing there uncomfortable, and it sometimes pulls on the gum. In those cases, releasing it can be part of the plan before braces or gum work.",
      },
      {
        type: "p",
        text: "If nothing bothers you, you don't need to do anything. A tie that causes no trouble is just a feature of your mouth.",
      },
      {
        type: "h2",
        text: "Laser Frenectomy in Navi Mumbai: How It Works Step by Step",
      },
      {
        type: "p",
        text: "At Biolume, Dr. Chordia holds a Fellowship in Laser Dentistry, and a frenectomy is one of the soft-tissue procedures a dental laser is well suited to. The laser cuts and seals the tissue at the same time. For suitable cases, that can mean less bleeding and faster healing, often without stitches.",
      },
      {
        type: "h3",
        text: "Step 1: Examination and a clear explanation",
      },
      {
        type: "p",
        text: "You see the tie on the intraoral camera screen, so you know what is being talked about. Dr. Chordia checks how far the tongue or lip actually moves and explains whether release will help.",
      },
      {
        type: "h3",
        text: "Step 2: Numbing, where needed",
      },
      {
        type: "p",
        text: "Older children and adults usually get a local anaesthetic so the area is numb. Very small ties may need less. If you or your child is nervous, say so at this point. Our [guide for nervous patients](/blog/dental-anxiety-dentist-vashi/) explains how we slow things down.",
      },
      {
        type: "h3",
        text: "Step 3: The release itself",
      },
      {
        type: "p",
        text: "The laser releases the fold in a short procedure. It is usually over in minutes, though the visit as a whole takes longer because of the explanation and aftercare.",
      },
      {
        type: "h3",
        text: "Step 4: Aftercare instructions",
      },
      {
        type: "p",
        text: "You'll be told what to eat, how to keep the area clean, and what to watch for. For tongue ties, gentle tongue exercises are often advised so the tissue doesn't tighten again as it heals.",
      },
      {
        type: "p",
        text: "Our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) lists the other soft-tissue procedures Dr. Chordia does with the laser.",
      },
      {
        type: "h2",
        text: "Healing After a Frenectomy: What to Expect",
      },
      {
        type: "p",
        text: "The area usually looks white or yellowish for a few days, which is normal healing and not an infection. Mild soreness is common, and soft, cool foods help. Most people find the first few days the most noticeable, with the area settling over the next one to two weeks.",
      },
      {
        type: "p",
        text: "Healing varies with age and how deep the release was. The exercises matter more than people expect, and skipping them is the usual reason a tie tightens up again. Tell us at the follow-up if anything feels wrong, and we'll check it.",
      },
      {
        type: "h2",
        text: "When You Do Not Need a Frenectomy",
      },
      {
        type: "p",
        text: "You don't need one if the tie causes no trouble with feeding, speech, eating or cleaning your teeth. You also don't need one just because someone online called it a tongue tie. And a baby who is feeding well usually needs nothing at all.",
      },
      {
        type: "p",
        text: "A frenectomy also isn't a fix for every speech delay or feeding difficulty. Those have many causes, which is why an assessment comes first and the procedure second, if at all.",
      },
      {
        type: "h2",
        text: "Book a Frenectomy Consultation in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book, and tell us what you or your child has been struggling with. Cost depends on the case and is confirmed after the consultation.",
      },
    ],
    faqs: [
      {
        q: "What is a frenectomy?",
        a: "A frenectomy is a short procedure that releases a tight frenulum, the fold of tissue under the tongue or under the upper lip. It's done to help movement, feeding, speech or gum comfort when the tie is causing a real problem.",
      },
      {
        q: "Does a tongue tie always need to be treated?",
        a: "No. Many tongue ties cause no trouble at all. Treatment is considered when a tie affects feeding, speech, eating or oral hygiene. A proper assessment tells you which group you're in.",
      },
      {
        q: "Is a frenectomy painful?",
        a: "Older children and adults are usually numbed first, so the procedure itself is comfortable. Some soreness for a few days afterwards is normal and manageable with soft foods and the aftercare you're given.",
      },
      {
        q: "How long does it take to recover from a tongue tie release?",
        a: "Most people feel the area settle over about one to two weeks. Full healing can take a little longer, depending on age and the type of release. Exercises help keep the tissue from tightening again.",
      },
      {
        q: "Can adults have a frenectomy in Vashi?",
        a: "Yes. Adults with a tight tongue or lip frenulum can be assessed and treated. It may be considered if the tie affects cleaning, comfort or gum health, or before braces and gum treatment.",
      },
      {
        q: "Is laser frenectomy better than a scalpel?",
        a: "The laser seals as it cuts, so for suitable cases there is often less bleeding and no stitches. A scalpel is still a sound option. Dr. Chordia will recommend the tool that suits the case, not the other way round.",
      },
      {
        q: "What does a frenectomy cost in Navi Mumbai?",
        a: "It depends on the type of tie and the age of the patient. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation.",
      },
    ],
  },
  {
    slug: "gummy-smile-treatment-vashi",
    title:
      "Too Much Gum When You Smile? What Gummy Smile Treatment in Vashi Involves, and When Laser Is Enough",
    excerpt:
      "A gummy smile has more than one cause, and the cause decides the treatment. Here is what laser gum contouring in Vashi can do, what it can't, and how to tell if you need it.",
    metaTitle: "Gummy Smile Treatment in Vashi | Biolume Dental Care",
    metaDescription:
      "Gummy smile in Vashi? Learn what causes it and when laser gum contouring helps. Dr. Chordia at Biolume Dental Care explains. Book a consultation.",
    isoDate: "2026-11-10",
    dateDisplay: "November 10, 2026",
    heroImage: {
      src: "/images/blog/gummy-smile-treatment-vashi-hero.jpg",
      alt: "Woman smiling in natural light, gummy smile treatment in Vashi, Navi Mumbai",
      photographer: "Andrea Piacquadio",
      photographerUrl: "https://www.pexels.com/@olly",
    },
    content: [
      {
        type: "p",
        text: "You look at a photo from a wedding and notice it: a wide band of gum above your top teeth. Since then you've been smiling with your lips closed. If that sounds familiar, you're far from alone, and gummy smile treatment in Vashi has more than one route. Dr. Dishani Chordia at Biolume Dental Care in Sector 19D explains what causes it, what laser contouring can do, and when it isn't the answer.",
      },
      {
        type: "h2",
        text: "What Makes a Smile Gummy",
      },
      {
        type: "p",
        text: "A gummy smile means a lot of gum shows when you smile, usually above the top front teeth. There's no single cause, and the cause decides the treatment. That's why a proper look comes before any plan.",
      },
      {
        type: "p",
        text: "The usual reasons are these:",
      },
      {
        type: "ul",
        items: [
          "Gum sitting too low on the teeth. The teeth are a normal length, but gum covers part of them, so they look short. Dentists call this altered passive eruption.",
          "An upper lip that lifts high. When the lip moves up more than usual as you smile, it shows more gum.",
          "A short upper lip, or a tall upper jaw. These come from the structure of your face and jaw, not from the gum itself.",
          "Gum overgrowth. Some medicines can thicken gum tissue, and so can long-standing plaque and inflammation.",
          "Worn or short teeth. Grinding can wear teeth down, which makes the gum look like it's taking over.",
        ],
      },
      {
        type: "p",
        text: "Many people have more than one of these at once. A [review of gummy smile correction](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11679169/) names the position of the gum and the movement of the lip as two of the most common causes. It also says that working out which one you have is what decides the treatment.",
      },
      {
        type: "p",
        text: "Dr. Chordia checks this first. She looks at your smile at rest and at full stretch, and you see the same pictures on the intraoral camera screen. Nothing is decided until you've seen what she sees.",
      },
      {
        type: "h2",
        text: "Gum Contouring in Vashi: How Laser Reshapes the Gum Line",
      },
      {
        type: "p",
        text: "If the gum sits too low on healthy teeth, the usual answer is to move the gum edge up and show more of the tooth. This is called gum contouring. When the bone needs attention too, it's called crown lengthening.",
      },
      {
        type: "p",
        text: "Dr. Chordia holds a Fellowship in Laser Dentistry, and the laser is one of the tools she uses for this. For suitable cases, a laser can mean less bleeding and no stitches. Here is how a visit usually goes.",
      },
      {
        type: "h3",
        text: "Step 1: Mapping the new gum line",
      },
      {
        type: "p",
        text: "Before anything is touched, Dr. Chordia marks where the new gum line would sit. The new line follows the shape of your lip and your teeth, so the smile looks balanced and not simply shorter on top. You approve the plan before she starts.",
      },
      {
        type: "h3",
        text: "Step 2: Numbing the area",
      },
      {
        type: "p",
        text: "The gum is numbed with a local anaesthetic. The aim is that you feel pressure and not pain, and you can ask her to pause at any point.",
      },
      {
        type: "h3",
        text: "Step 3: Reshaping with the laser",
      },
      {
        type: "p",
        text: "The laser removes the extra gum tissue and shapes the new edge, sealing as it goes. For a small number of teeth, the reshaping is often finished in a single visit.",
      },
      {
        type: "h3",
        text: "Step 4: Aftercare and a check-up",
      },
      {
        type: "p",
        text: "You leave with written advice on food, cleaning and what to avoid. Dr. Chordia sees you again to check how the gum is settling.",
      },
      {
        type: "p",
        text: "Gum contouring also fits inside the wider picture of smile design. Our [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/) explains how it sits alongside whitening, bonding and veneers, and our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) lists the other soft-tissue work Dr. Chordia does with the laser.",
      },
      {
        type: "h2",
        text: "Gummy Smile Laser Treatment in Navi Mumbai: When Contouring Is Enough",
      },
      {
        type: "p",
        text: "Laser contouring works when the problem is gum tissue. It doesn't change how high your lip lifts or how tall your upper jaw is.",
      },
      {
        type: "p",
        text: "If bone sits too close to the gum edge, the plan changes, because the bone may need reshaping too. Dr. Chordia will tell you at the consultation if that applies to you.",
      },
      {
        type: "p",
        text: "If a lip that lifts too high is the main cause, the options are different. Muscle-relaxing injections and lip repositioning surgery are both used for that, and they usually involve another specialist. A tall upper jaw can mean orthodontic or jaw-surgery planning. Removing gum alone in those cases would leave you with short-looking teeth, so Dr. Chordia would refer you instead.",
      },
      {
        type: "p",
        text: "The reason for an honest assessment is simple: you only do what will help. If you'd like some general background first, Cleveland Clinic has a clear page on [gingivectomy](https://my.clevelandclinic.org/health/treatments/24749-gingivectomy), which is the removal of excess gum tissue.",
      },
      {
        type: "h2",
        text: "Healing After Gum Contouring: What to Expect",
      },
      {
        type: "p",
        text: "The gum can look swollen, and a little white or red, for the first few days. Soft, cool foods help, and gentle cleaning keeps the area from getting irritated. Many people are back to their routine soon after, but it depends on how much was done.",
      },
      {
        type: "p",
        text: "The final gum line takes a few weeks to show. In some cases the gum edge can drift back down a little as it heals. That's why Dr. Chordia checks it again and doesn't call it finished on the day.",
      },
      {
        type: "p",
        text: "Results tend to last when the cause was gum position and you keep your gums healthy. They depend on the case, so ask about your own at the consultation.",
      },
      {
        type: "h2",
        text: "When You Do Not Need Treatment for a Gummy Smile",
      },
      {
        type: "p",
        text: "You don't need to do anything if the gum showing doesn't bother you. A smile with some gum in it is still a smile. Candid photos tend to catch everyone at their least rehearsed, and that's often all it is.",
      },
      {
        type: "p",
        text: "Hold off if your gums are red, swollen or bleeding. Overgrowth from inflammation needs sorting out first, and a thorough clean may be all you need. If you're not sure which smile fix suits you, our guide to [whitening, bonding or veneers](/blog/cosmetic-dentist-vashi-whitening-bonding-veneers/) starts from what you see in the mirror.",
      },
      {
        type: "p",
        text: "And if the thing pulling at your upper lip is a thick band of tissue between lip and gum, that's a separate question. Our [frenectomy guide](/blog/frenectomy-tongue-tie-lip-tie-vashi/) covers it.",
      },
      {
        type: "h2",
        text: "Book a Gummy Smile Consultation in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book, and tell us what you notice when you smile. Cost depends on the case, and the exact figure is confirmed after the consultation.",
      },
    ],
    faqs: [
      {
        q: "What causes a gummy smile?",
        a: "Gum sitting too low on the teeth, an upper lip that lifts high, a short lip or tall upper jaw, gum overgrowth and worn teeth are the usual ones. Many people have more than one. A check of your smile tells you which applies.",
      },
      {
        q: "Does gum contouring hurt?",
        a: "The gum is numbed first, so you should feel pressure and not pain during the procedure. Some tenderness for a few days afterwards is normal. Soft foods and the aftercare advice you're given help.",
      },
      {
        q: "Is gum contouring permanent?",
        a: "Results tend to last when the cause was gum position and your gums stay healthy. In some cases the gum edge drifts back down a little during healing, so a follow-up visit is part of the plan.",
      },
      {
        q: "Is laser gum contouring better than surgery with a scalpel?",
        a: "The laser seals as it cuts, so for suitable cases there is often less bleeding and no stitches. A scalpel is still a sound option. Dr. Chordia recommends the tool that suits your case.",
      },
      {
        q: "Can a gummy smile be fixed without surgery?",
        a: "Sometimes. If your teeth are short, bonding or veneers can lengthen them. If the lip is the cause, injections are one option. Whether you need anything at all depends on the cause.",
      },
      {
        q: "How long does recovery take after gum contouring?",
        a: "The gum usually feels settled within a week or two, though the final shape takes a few weeks to show. How long depends on how much gum was reshaped.",
      },
      {
        q: "What does gummy smile treatment cost in Navi Mumbai?",
        a: "It depends on how many teeth are involved and whether bone needs attention. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation.",
      },
    ],
  },
  {
    slug: "mouth-ulcer-treatment-vashi",
    title:
      "A Mouth Ulcer That Won't Go Away? When to Wait, and When to Get It Looked At in Vashi",
    excerpt:
      "Most mouth ulcers heal on their own in a week or two. Here is where the line sits, what a check involves, and what laser can and can't do for a mouth ulcer in Vashi.",
    metaTitle: "Mouth Ulcer Treatment in Vashi | Biolume Dental Care",
    metaDescription:
      "Mouth ulcer in Vashi that won't heal? Learn what's normal, when to get it checked and how laser can help. Dr. Chordia at Biolume explains. Book a visit.",
    isoDate: "2026-11-10",
    dateDisplay: "November 10, 2026",
    heroImage: {
      src: "/images/blog/mouth-ulcer-treatment-vashi-hero.jpg",
      alt: "Woman holding a warm drink by a sunlit window, mouth ulcer treatment in Vashi, Navi Mumbai",
      photographer: "Fvno Fotografía",
      photographerUrl: "https://www.pexels.com/@stefanoph",
    },
    content: [
      {
        type: "p",
        text: "Most mouth ulcers clear up on their own within a week or two. If yours hasn't, you're probably wondering whether to keep waiting or look for mouth ulcer treatment in Vashi. This guide sets out where the line sits: what's ordinary, what needs a check, and what a visit involves. Dr. Dishani Chordia at Biolume Dental Care in Sector 19D explains.",
      },
      {
        type: "h2",
        text: "How Long a Mouth Ulcer Should Last, and Why Most Are Harmless",
      },
      {
        type: "p",
        text: "The NHS says mouth ulcers are common and [should clear up on their own within a week or two](https://www.nhs.uk/conditions/mouth-ulcers/). They hurt more than their size suggests. The tongue also finds them within seconds and refuses to leave them alone.",
      },
      {
        type: "p",
        text: "Most single ulcers have an ordinary cause. The usual ones are:",
      },
      {
        type: "ul",
        items: [
          "Biting the inside of your cheek or lip",
          "A rough filling, a sharp tooth edge, or a denture or brace that rubs",
          "A burn from hot food or drink",
          "A toothbrush that catches the gum, or a toothpaste that irritates",
          "Feeling tired, stressed or anxious",
          "Low levels of some vitamins or minerals, such as iron or folic acid",
        ],
      },
      {
        type: "p",
        text: "If you can point to one of these, and the ulcer is shrinking, you can usually leave it alone. The cause matters more than the ulcer. A sharp tooth edge, for example, will keep making new ulcers until someone smooths it.",
      },
      {
        type: "h2",
        text: "A Mouth Ulcer That Won't Heal: When to Get It Checked",
      },
      {
        type: "p",
        text: "The NHS advice is to see a dentist or GP if an ulcer [lasts longer than three weeks](https://www.nhs.uk/conditions/mouth-ulcers/). Most are still harmless, but a long-lasting one is sometimes a sign of something more serious, which is why it's worth having it looked at. Waiting longer doesn't help.",
      },
      {
        type: "p",
        text: "Book sooner if you notice any of these:",
      },
      {
        type: "ul",
        items: [
          "An ulcer that is getting bigger instead of smaller",
          "A hard lump near it, or a red or white patch in your mouth",
          "Ulcers that keep coming back in the same spot",
          "Bleeding you can't explain, or trouble chewing or swallowing",
        ],
      },
      {
        type: "p",
        text: "None of these means something is wrong. They're simply the things worth showing someone, so a professional can tell you.",
      },
      {
        type: "h2",
        text: "What a Mouth Ulcer Check at Biolume Involves",
      },
      {
        type: "h3",
        text: "Step 1: A careful look and a few questions",
      },
      {
        type: "p",
        text: "Dr. Chordia asks how long the ulcer has been there, whether it hurts, and whether you've had others. She looks at it closely, and you see the same view on the intraoral camera screen. If you're nervous about someone looking inside your mouth, our [guide for nervous patients](/blog/dental-anxiety-dentist-vashi/) explains how we slow things down.",
      },
      {
        type: "h3",
        text: "Step 2: Looking for the cause",
      },
      {
        type: "p",
        text: "She checks nearby teeth, fillings and any denture or brace for a sharp or rough spot. Many ulcers that keep returning in one place turn out to be a mechanical problem that takes minutes to fix.",
      },
      {
        type: "h3",
        text: "Step 3: Deciding what happens next",
      },
      {
        type: "p",
        text: "There are three usual outcomes. It may be fine to wait and watch. The cause may need fixing, and a soothing gel or rinse may help in the meantime. Or the ulcer may need a closer look. In that case the next step is a small tissue sample or a referral, so it can be examined properly.",
      },
      {
        type: "h3",
        text: "Step 4: A follow-up",
      },
      {
        type: "p",
        text: "If you're waiting and watching, Dr. Chordia tells you exactly how long to wait and what change would mean you should come back sooner.",
      },
      {
        type: "h2",
        text: "Laser for Mouth Ulcers in Navi Mumbai: What It Can and Can't Do",
      },
      {
        type: "p",
        text: "Dr. Chordia holds a Fellowship in Laser Dentistry, and a dental laser is one tool she can use on some ulcers and soft-tissue sores. For suitable cases, it can ease discomfort and may help the area heal sooner. Our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) lists what else it is used for.",
      },
      {
        type: "p",
        text: "It has limits. Laser doesn't stop new ulcers from appearing, and it doesn't replace finding the cause. It's the same soft-tissue approach she uses for [gum contouring](/blog/gummy-smile-treatment-vashi/) and for a [frenectomy](/blog/frenectomy-tongue-tie-lip-tie-vashi/), and it's offered only when it suits the problem.",
      },
      {
        type: "h2",
        text: "What Helps at Home, and When You Do Not Need to Come In",
      },
      {
        type: "p",
        text: "You can ease a mouth ulcer at home while it heals. The NHS suggests avoiding spicy, salty and acidic food, avoiding very hot drinks, and rinsing with warm salt water. A pharmacist can suggest a gel or mouthwash for the pain.",
      },
      {
        type: "p",
        text: "You don't need to come in if the ulcer is under two weeks old and getting smaller. An obvious cause, like a cheek bite, makes that even safer. Give it time. If it's still there after three weeks, or you're worried sooner, come in anyway.",
      },
      {
        type: "h2",
        text: "Book a Mouth Ulcer Check in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book, and tell us how long the ulcer has been there. Cost depends on what is needed, and the exact figure is confirmed after the consultation.",
      },
    ],
    faqs: [
      {
        q: "How long does a mouth ulcer take to heal?",
        a: "Most heal on their own within a week or two. If an ulcer is still there after three weeks, get it checked by a dentist or GP.",
      },
      {
        q: "When should I see a dentist for a mouth ulcer?",
        a: "Come in if it lasts more than three weeks, keeps growing, or keeps returning in the same spot. A lump or a red or white patch nearby is another reason. You can also come in sooner just to be sure.",
      },
      {
        q: "Is a mouth ulcer that won't heal serious?",
        a: "Usually not, but a long-lasting one is sometimes a sign of something that needs treatment. That's why it's worth getting it looked at rather than waiting.",
      },
      {
        q: "What causes mouth ulcers?",
        a: "Common causes include biting your cheek, a sharp tooth or rough filling, hot food and a rubbing denture or brace. Stress, tiredness and low levels of some vitamins also play a part. Often the cause is simple and fixable.",
      },
      {
        q: "Can laser treatment help mouth ulcers?",
        a: "For some ulcers, a dental laser can ease discomfort and may help healing along. It doesn't stop new ulcers from appearing. Dr. Chordia will say whether it suits yours.",
      },
      {
        q: "Can stress cause mouth ulcers?",
        a: "Yes. Feeling stressed, anxious or run down is a recognised trigger for some people. If they keep returning, a check can rule out other causes.",
      },
      {
        q: "What does mouth ulcer treatment cost in Vashi?",
        a: "It depends on whether the ulcer needs a check, a cause fixed, or a procedure. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation.",
      },
    ],
  },
  {
    slug: "tmj-jaw-pain-treatment-vashi",
    title:
      "Jaw Clicking or Aching? When TMJ Pain in Vashi Needs a Dentist, and When It Doesn't",
    excerpt:
      "A clicking jaw is often harmless. Here is when jaw pain is worth a check, what the visit involves, and what usually helps with TMJ pain in Vashi.",
    metaTitle: "TMJ Jaw Pain Treatment in Vashi | Biolume Dental Care",
    metaDescription:
      "Jaw clicking or pain when you chew? TMJ jaw pain treatment in Vashi: what is normal, when to get checked. Dr. Chordia, Biolume Dental Care. Book a visit.",
    isoDate: "2026-11-19",
    dateDisplay: "November 19, 2026",
    heroImage: {
      src: "/images/blog/tmj-jaw-pain-treatment-vashi-hero.jpg",
      alt: "Man closing his eyes and rubbing his temples, TMJ jaw pain treatment in Vashi, Navi Mumbai",
      photographer: "Vitaly Gariev",
      photographerUrl: "https://www.pexels.com/@silverkblack",
    },
    content: [
      {
        type: "p",
        text: "You bite into breakfast and your jaw clicks. Or you wake up with a dull ache in front of your ear and a tight feeling when you open wide. Most people searching for TMJ jaw pain treatment in Vashi start from a moment like that. Dr. Dishani Chordia at Biolume Dental Care in Sector 19D explains what the jaw joint is doing, when a click is harmless, and when it deserves a proper look.",
      },
      {
        type: "h2",
        text: "Why Your Jaw Clicks, and Why a Click Alone Is Usually Fine",
      },
      {
        type: "p",
        text: "You have a joint just in front of each ear that hinges and slides every time you talk, chew or yawn. It is called the temporomandibular joint, or TMJ. When something in that system is off, the problem is called temporomandibular disorder, or TMD.",
      },
      {
        type: "p",
        text: "The NHS describes TMD as a condition affecting the movement of the jaw that is [not usually serious and generally gets better on its own](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/). That is worth hearing first, because a clicking jaw sounds worse than it usually is.",
      },
      {
        type: "p",
        text: "The same page lists the usual causes:",
      },
      {
        type: "ul",
        items: [
          "Teeth grinding or clenching",
          "Wear and tear in the joint",
          "A blow to the head or face",
          "Stress, which makes people tense their jaw without noticing",
          "An uneven bite",
        ],
      },
      {
        type: "p",
        text: "A click that doesn't hurt and doesn't stop you opening wide is a noise, not a problem. Plenty of people have one for years. If that is you, leave it alone.",
      },
      {
        type: "h2",
        text: "Jaw Pain When Chewing: Signs Worth Getting Checked",
      },
      {
        type: "p",
        text: "The line moves once the click comes with company. Book a visit if you notice any of these:",
      },
      {
        type: "ul",
        items: [
          "Pain around the jaw, ear or temple, especially when you chew",
          "A click or pop that hurts",
          "Trouble opening your mouth fully, or the jaw catching on the way",
          "A dull headache around the temples, or a sore jaw when you wake",
          "Pain that has lasted more than a couple of weeks",
        ],
      },
      {
        type: "p",
        text: "Some jaw pain isn't from the joint at all. A tooth, an ear problem or a sinus issue can all feel like jaw pain, so a check also helps rule those out.",
      },
      {
        type: "p",
        text: "One thing shouldn't wait. If your jaw locks and won't release, or the pain stops you eating or drinking, get help the same day from a dentist, a doctor or the nearest emergency service.",
      },
      {
        type: "h2",
        text: "What a Jaw Pain Check at Biolume Involves",
      },
      {
        type: "h3",
        text: "Step 1: Your story",
      },
      {
        type: "p",
        text: "Dr. Chordia asks which side hurts, when it started and whether mornings are worse. She also asks about stress, past knocks to the face, and whether anyone has noticed you grinding at night. Your answers narrow things down faster than any scan.",
      },
      {
        type: "h3",
        text: "Step 2: Feel and move",
      },
      {
        type: "p",
        text: "She rests her fingers on the joint and the chewing muscles while you open, close and move your jaw side to side. She is checking how far it opens, where it clicks, and which muscles are tender. If you're nervous about being examined, our [guide for nervous patients](/blog/dental-anxiety-dentist-vashi/) explains how we slow things down.",
      },
      {
        type: "h3",
        text: "Step 3: Teeth and bite",
      },
      {
        type: "p",
        text: "Worn edges, a cracked tooth or a bite that meets unevenly can all load the joint. She looks at these on the intraoral camera, so you see what she sees. A digital X-ray is taken only if she needs to look further.",
      },
      {
        type: "h3",
        text: "Step 4: A plan that starts gently",
      },
      {
        type: "p",
        text: "For most people the plan begins with easing the strain, not with a procedure. She tells you what she thinks is behind it, what to try first, and when to come back if it hasn't settled. Nothing starts until you agree.",
      },
      {
        type: "h2",
        text: "TMJ Treatment in Navi Mumbai: What Usually Helps",
      },
      {
        type: "p",
        text: "Because TMD often settles by itself, the first steps are simple. The NHS suggests eating soft food, using a warm or cold pack on the jaw, gently massaging the sore muscles, and asking a pharmacist about a suitable painkiller. It also suggests staying away from chewing gum, biting your nails and yawning very wide.",
      },
      {
        type: "p",
        text: "One habit is worth fixing for most people: keep your teeth apart whenever you're not eating. Notice how often they're touching while you work or scroll. Many people find they clench without knowing it.",
      },
      {
        type: "p",
        text: "If grinding looks like the cause, Dr. Chordia will talk through ways to protect your teeth and rest the muscles at night, and tell you whether a custom night guard suits you. If the pain stays, she may suggest jaw exercises with a physiotherapist or refer you to a specialist.",
      },
      {
        type: "h3",
        text: "Where laser fits in",
      },
      {
        type: "p",
        text: "Dr. Chordia holds a Fellowship in Laser Dentistry, and our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) lists TMJ therapy among its uses. Think of laser as an add-on for some muscle and joint discomfort in suitable cases. It is not a first step, and it won't change the habits behind the problem. She will say plainly whether it is worth it for you.",
      },
      {
        type: "p",
        text: "If worn or chipped teeth are part of the picture, repairing them is a separate conversation, and our [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/) explains those options.",
      },
      {
        type: "h2",
        text: "Jaw Pain That Isn't Worth a Visit Yet",
      },
      {
        type: "p",
        text: "You don't need to come in for a click that doesn't hurt. You also don't need to rush for a sore jaw after a long dental visit, a hard bite into something chewy, or a very wide yawn. These usually ease within a few days if you stick to soft food and rest the joint.",
      },
      {
        type: "p",
        text: "Give it two weeks. If the ache is still there, it's getting worse, or your jaw has started to catch, come in. A check is quick, and it is better than guessing.",
      },
      {
        type: "h2",
        text: "Book a Jaw Pain Check in Vashi",
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Use the form on our [contact page](/contact/) to book, and tell us which side hurts and for how long. Cost depends on what is needed, and the exact figure is confirmed after the consultation.",
      },
    ],
    faqs: [
      {
        q: "Is a clicking jaw serious?",
        a: "Usually not. The NHS says TMD is not usually serious and generally gets better on its own. A click that doesn't hurt and doesn't limit how far you can open is nothing to worry about.",
      },
      {
        q: "When should I see a dentist for jaw pain?",
        a: "Come in if the pain has lasted more than a couple of weeks, the click hurts, or your jaw catches when you open it. If your jaw locks or you can't eat or drink, get help the same day.",
      },
      {
        q: "Can stress cause jaw pain?",
        a: "Yes. Stress makes many people clench or grind without noticing, which strains the jaw muscles and the joint. Keeping your teeth apart when you're not eating often helps.",
      },
      {
        q: "Does a clicking jaw need treatment?",
        a: "Not if it doesn't hurt or restrict movement. Treatment is for pain, locking or trouble opening wide, and it usually starts with simple measures like soft food and easing the strain on the jaw.",
      },
      {
        q: "Can TMJ pain go away on its own?",
        a: "Often it does. The NHS says TMD usually gets better without treatment, though self-care can ease it faster. If it hasn't improved in a couple of weeks, get it checked.",
      },
      {
        q: "Which dentist should I see for TMJ pain in Vashi?",
        a: "A dentist who examines the joint, muscles, teeth and bite together. Dr. Chordia at Biolume Dental Care in Sector 19D does this and will refer you to another specialist if the cause is outside dentistry.",
      },
      {
        q: "What does TMJ treatment cost in Vashi?",
        a: "It depends on whether you need advice, a night guard or further care. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation.",
      },
    ],
  },
  {
    slug: "tooth-gem-before-wedding-vashi",
    title: "Getting a Tooth Gem Before a Wedding in Vashi? Check These First",
    excerpt: "The order matters: tooth check, any repairs, whitening if you want it, then the gem. Here is who should wait and what to do if it comes loose.",
    metaTitle: "Tooth Gem Before a Wedding in Vashi | Biolume Dental",
    metaDescription: "Thinking of a tooth gem in Vashi before a wedding? See who should skip it, when to book and how to care for it. Book a check at Biolume, Sector 19D.",
    isoDate: "2026-11-30",
    dateDisplay: "November 30, 2026",
    reviewedDisplay: "November 30, 2026",
    heroImage: {
      src: "/images/blog/tooth-gem-before-wedding-vashi-hero.jpg",
      alt: "Tooth jewellery Navi Mumbai: woman in festive dress smiling, for a guide to a tooth gem before a wedding",
      photographer: "Yan Krukau",
      photographerUrl: "https://www.pexels.com/@yankrukov"
    },
    content: [
      {
        type: "p",
        text: "Get the tooth checked first, then the gem: that is the short answer if you want a tooth gem before a wedding in Vashi. At Biolume Dental Care in Sector 19D, the gem itself is the quick part. What deserves your planning is everything that should happen before it."
      },
      {
        type: "p",
        text: "A gem sits on the front of a tooth, right where the camera looks. You want that tooth healthy, clean and the shade you plan to keep."
      },
      {
        type: "h2",
        text: "Is a tooth gem safe for your teeth?"
      },
      {
        type: "p",
        text: "It can be, when a dentist places it on a healthy tooth. The gem is bonded to the enamel with a dental adhesive. There's no drilling and no injection, and a dentist can take it off later."
      },
      {
        type: "p",
        text: "Safe is not the same as risk free. [Cleveland Clinic's 2025 article on tooth gems](https://health.clevelandclinic.org/are-tooth-gems-safe) says the risk of harm is low when a professional applies one. It also lists what can still go wrong: chipping, discolouration, gum inflammation, decay and enamel damage."
      },
      {
        type: "p",
        text: "Plaque is the part you can do something about. A gem is a small raised object, and plaque likes an edge to hide against. So brush gently around it every day, without scrubbing hard over the gem."
      },
      {
        type: "p",
        text: "Home kits are a different matter."
      },
      {
        type: "p",
        text: "The same article advises against them, because the glue or the gem may not be made for use in the mouth. Household glue on a tooth is a poor idea in any week, and a worse one in a wedding week."
      },
      {
        type: "p",
        text: "The World Health Organization's [2025 oral health fact sheet](https://www.who.int/news-room/fact-sheets/detail/oral-health) names untreated decay in permanent teeth as the most common health condition. It cites the Global Burden of Disease 2021. Early decay often doesn't hurt, so a tooth can feel fine and still need attention before anything is stuck to it."
      },
      {
        type: "p",
        text: "That is why we look before we bond. You see the tooth on the intraoral camera, so you know what we know."
      },
      {
        type: "h2",
        text: "Who should skip it, at least for now"
      },
      {
        type: "p",
        text: "Some mouths aren't ready, and an honest check should say so. Hold off, or ask first, if any of these sounds like you:"
      },
      {
        type: "ul",
        items: [
          "The tooth you have in mind has decay or a large filling",
          "Your gums bleed when you brush, or look puffy",
          "That tooth has a crown or veneer, since a gem may not bond to it the same way",
          "You're wearing braces",
          "You're under about 16, or the front teeth have only recently come through",
          "You tend to bite threads, pen caps or nails with your front teeth"
        ]
      },
      {
        type: "p",
        text: "Many of these are delays, not a permanent no. A filling or a gum clean can come first, and the gem can follow."
      },
      {
        type: "p",
        text: "You also don't need a gem to have a photo-ready smile. If what bothers you is colour, a chip or the shape of a tooth, a sparkle may draw the eye straight to it. Our guide to [whitening, bonding and veneers](/blog/cosmetic-dentist-vashi-whitening-bonding-veneers/) is the better place to start."
      },
      {
        type: "h2",
        text: "Whitening before the tooth gem, and the rest of the order"
      },
      {
        type: "p",
        text: "Plan backwards from the first function, not the wedding day. Mehendi, haldi and the sangeet all get photographed too."
      },
      {
        type: "p",
        text: "The check comes first, while there is still room in the diary to fix something. A small filling is easy to arrange early and awkward to squeeze between outfit fittings."
      },
      {
        type: "p",
        text: "Next comes cleaning, and whitening if you want it. Whiten before the gem, because the gel can't reach the enamel under it. Take the gem off months later and you could find a small patch in a different shade."
      },
      {
        type: "p",
        text: "Whitening needs its own breathing space. We ask you to avoid staining food and drink, including coffee, red wine and turmeric, for 48 hours afterwards. So keep it well clear of haldi week's turmeric-heavy meals."
      },
      {
        type: "p",
        text: "Sensitivity to hot or cold after whitening usually fades within a few days. Leave room for that too."
      },
      {
        type: "p",
        text: "The gem goes on last. The visit usually takes under 30 minutes. We clean and prepare the surface, bond the gem, set it with a curing light and smooth any extra adhesive."
      },
      {
        type: "p",
        text: "Afterwards, wait about an hour before eating or drinking. Keep hard or sticky food off that tooth for 24 hours, so put the gem visit at least a full day before the first function."
      },
      {
        type: "p",
        text: "The chikki can wait."
      },
      {
        type: "p",
        text: "Tell us the dates when you book. We can then say whether everything fits, or whether it's wiser to skip whitening and place only the gem. Our [tooth jewellery page](/services/tooth-jewellery-vashi-navi-mumbai/) shows how the appointment works, and the [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/) covers whitening."
      },
      {
        type: "h2",
        text: "If the gem comes loose during the celebrations"
      },
      {
        type: "p",
        text: "Don't glue it back."
      },
      {
        type: "p",
        text: "If it's loose but still attached, leave it alone and avoid biting with that tooth. Don't test it with your tongue or a fingernail every few minutes, tempting as that is."
      },
      {
        type: "p",
        text: "If it has come off, keep the gem somewhere safe and contact us. It can often be bonded again. If you swallowed it, Cleveland Clinic notes that the gem is small, so there's probably not much of an impact."
      },
      {
        type: "p",
        text: "Coughing, trouble breathing or a feeling that something went down the wrong way is different. Get medical help at once."
      },
      {
        type: "p",
        text: "See us soon if the tooth feels sharp or rough, hurts, or the gum beside it turns red and swollen. A missing gem on a comfortable tooth is not an emergency, and it can wait until the functions are over."
      },
      {
        type: "p",
        text: "When you're ready to have the gem removed, let a dentist do it. Picking it off can damage the surface. We remove the gem and adhesive, then polish the tooth."
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Book through our [contact page](/contact/) and mention your first function date."
      },
      {
        type: "p",
        text: "Dr. Dishani Chordia will check the tooth and tell you plainly whether a gem is a good fit."
      }
    ],
    faqs: [
      {
        q: "How long does a tooth gem last?",
        a: "Anywhere from a few months to a couple of years. Your bite, your food and how you brush around it all make a difference."
      },
      {
        q: "Do I have to remove the gem after the wedding?",
        a: "No. You can keep it while it's comfortable and the area stays clean. Have it looked at during your regular check-ups."
      },
      {
        q: "Can I get a tooth gem on a veneer or crown?",
        a: "Ask first. Bonding to porcelain or ceramic is different from bonding to enamel, so we may suggest a neighbouring natural tooth instead."
      },
      {
        q: "Which tooth is usually chosen for a gem?",
        a: "Often an upper front tooth or a canine. Smile naturally at your check, so the position suits how much of your teeth actually shows."
      },
      {
        q: "What does a tooth gem cost in Vashi?",
        a: "It depends on the gem you choose and whether the tooth needs anything first. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation."
      }
    ]
  },
  {
    slug: "crown-lengthening-recovery-vashi",
    title: "Crown Lengthening Recovery in Vashi, and When Your New Crown Can Go On",
    excerpt: "What the first few weeks feel like, why the gum needs months to settle, and why front teeth often wait longer than back teeth for the final crown.",
    metaTitle: "Crown Lengthening Recovery in Vashi | Biolume Dental",
    metaDescription: "Crown lengthening recovery in Vashi: what heals when, and why your new crown has to wait. From Biolume Dental Care, Sector 19D. Book a gum check today.",
    isoDate: "2026-12-14",
    dateDisplay: "December 14, 2026",
    reviewedDisplay: "December 14, 2026",
    heroImage: {
      src: "/images/blog/crown-lengthening-recovery-vashi-hero.jpg",
      alt: "Crown lengthening Vashi: dentist showing a smiling patient a tooth model before gum surgery",
      photographer: "Anna Shvets",
      photographerUrl: "https://www.pexels.com/@shvetsa"
    },
    content: [
      {
        type: "p",
        text: "\"The tooth has broken below the gum line.\" It's an unwelcome sentence to hear from the dental chair, usually when all you wanted was a crown. At Biolume Dental Care in Sector 19D, Vashi, this is when crown lengthening comes into the conversation."
      },
      {
        type: "p",
        text: "The short version of crown lengthening recovery: the sore part is mostly days, and the settling part is months."
      },
      {
        type: "h2",
        text: "Why does a tooth need more length before a crown?"
      },
      {
        type: "p",
        text: "A crown needs a collar of sound tooth to hold on to. If the break or decay runs under the gum, there's nothing clean to grip, and the edge of the crown ends up buried."
      },
      {
        type: "p",
        text: "Crown lengthening moves the gum edge down on a lower tooth, or up on an upper one. Sometimes a little bone is reshaped too."
      },
      {
        type: "p",
        text: "The bone matters more than people expect. Your gum likes to keep a certain height above the bone, a bit like a hem that keeps falling to the same place. A [2026 review in Dentistry Journal](https://pmc.ncbi.nlm.nih.gov/articles/PMC13408112/) notes that leaving at least 3 mm between bone and gum edge keeps regrowth to a minimum."
      },
      {
        type: "p",
        text: "So a laser isn't automatically the answer. If only soft gum is in the way, a dental laser can often do the job with less bleeding and no stitches, for suitable cases. If bone needs reshaping, that changes the plan, and I'd tell you so before we book anything."
      },
      {
        type: "p",
        text: "The other reason for this procedure is looks, where healthy teeth seem short under extra gum. That has its own guide: [gummy smile treatment](/blog/gummy-smile-treatment-vashi/)."
      },
      {
        type: "h2",
        text: "Crown lengthening healing time, stage by stage"
      },
      {
        type: "p",
        text: "These are typical stages. Yours depends on how many teeth are involved and whether bone was reshaped."
      },
      {
        type: "h3",
        text: "The day of the procedure"
      },
      {
        type: "p",
        text: "The area stays numb for a few hours. As that fades, expect tenderness and a little oozing. Take the medicine you've been given as directed, rest, and stick to soft, cool food."
      },
      {
        type: "h3",
        text: "Days two and three"
      },
      {
        type: "p",
        text: "Swelling is often at its most noticeable now. A cold pack on the cheek for short spells can help. Curd rice, khichdi that has cooled a bit and soft idli are good company."
      },
      {
        type: "p",
        text: "The extra-crisp papad is not."
      },
      {
        type: "h3",
        text: "The first two weeks"
      },
      {
        type: "p",
        text: "Soreness usually eases day by day. If you have stitches or a gum dressing, they're often removed after a week or two. Brush your other teeth normally, and clean the treated area only the way you've been shown."
      },
      {
        type: "p",
        text: "Use a mouth rinse if one is prescribed. Don't poke the gum to check on it."
      },
      {
        type: "h3",
        text: "Weeks three to twelve"
      },
      {
        type: "p",
        text: "It will feel normal long before it has finished healing."
      },
      {
        type: "p",
        text: "The tooth may be sensitive to cold for a while, because more of it is now exposed. Keep the temporary filling or crown in place, and call if it loosens."
      },
      {
        type: "p",
        text: "If you are wondering about pain during the first hour, there is a small Indian figure. In a [2024 randomised trial in the Journal of Clinical and Diagnostic Research](https://jcdr.net/article_abstract.asp?issn=0973-709x&year=2024&volume=18&issue=3&page=ZC25&issn=0973-709x&id=19214), pain was scored one hour after laser crown lengthening. The averages were 0.5 out of 10 with one laser and 1.3 with another."
      },
      {
        type: "p",
        text: "Read that carefully. It had only 14 patients, it compared two lasers rather than a laser with a scalpel, and it says nothing about surgery that reshapes bone."
      },
      {
        type: "h2",
        text: "How long should you wait for the crown?"
      },
      {
        type: "p",
        text: "Longer than you'd like."
      },
      {
        type: "p",
        text: "The same 2026 review advises at least 3 months before the final crown on back teeth. For front teeth, where looks matter most, it can be up to 6. It reports that most of the tissue repair happens within the first 3 months, with the gum usually stable by 6."
      },
      {
        type: "p",
        text: "The reason is simple. The gum tends to creep back a little as it heals. Fit the final crown too early and its edge can end up hidden under gum, or a thin line can show later when things shift."
      },
      {
        type: "p",
        text: "I'd rather wait for the gum to settle than rush the crown. A front tooth especially gets looked at in every photo, and a few extra weeks with a temporary is a fair trade."
      },
      {
        type: "p",
        text: "In the meantime, you're not left with a bare stump. We'll usually plan a temporary filling or crown so the tooth is covered. Chew on it gently, skip sticky sweets on that side, and floss by sliding the thread out sideways instead of snapping it up."
      },
      {
        type: "p",
        text: "If you have a wedding or a long trip coming, say so early. It may change when we start."
      },
      {
        type: "h2",
        text: "Is crown lengthening always the right call?"
      },
      {
        type: "p",
        text: "No. Some teeth are too far gone to be worth it."
      },
      {
        type: "p",
        text: "Before we start, I want you to see the X-ray and know the alternative, including taking the tooth out. Here's what I look at first:"
      },
      {
        type: "ul",
        items: [
          "How far below the gum the break or decay goes",
          "How long the root is, and how much bone would still hold it",
          "Whether the tooth needs a [root canal](/services/root-canal-treatment-vashi-navi-mumbai/) before anything else",
          "How your gum line will look next to the neighbouring teeth",
          "Whether your gums are healthy enough to heal well"
        ]
      },
      {
        type: "p",
        text: "If removing bone would weaken the tooth or its neighbour, I'd talk you through other options rather than push ahead. Smoking and poorly controlled diabetes can slow healing, so mention both."
      },
      {
        type: "p",
        text: "And you may not need it at all. If the edge of the break sits above the gum, a filling or crown can often go straight on."
      },
      {
        type: "h2",
        text: "When to call during recovery"
      },
      {
        type: "p",
        text: "Some discomfort is expected. It should be heading in one direction, which is down."
      },
      {
        type: "p",
        text: "Contact us the same day if bleeding doesn't settle with gentle pressure. Do the same if swelling grows after day three, or pain gets worse. Fever, pus or a bad taste that won't go also need a look."
      },
      {
        type: "p",
        text: "Trouble breathing or swallowing, or swelling spreading towards the eye or neck, means going to a hospital emergency department straight away."
      },
      {
        type: "p",
        text: "You don't need to come in just because the tooth looks longer than before. That was the point."
      },
      {
        type: "p",
        text: "Our [laser dentistry page](/services/laser-dentistry-vashi-navi-mumbai/) covers where a laser helps with gum work. If the tooth is part of a bigger cosmetic plan, start with the [smile makeover page](/services/smile-makeover-vashi-navi-mumbai/)."
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Book a gum check through our [contact page](/contact/)."
      },
      {
        type: "p",
        text: "Dr. Dishani Chordia will look at the tooth, explain the timeline and tell you plainly whether it's worth saving this way."
      }
    ],
    faqs: [
      {
        q: "Is crown lengthening painful?",
        a: "You'll have local anaesthetic, so you should feel pressure rather than sharp pain during the procedure. Soreness afterwards is common and usually manageable with the medicine your dentist advises."
      },
      {
        q: "Is laser crown lengthening available in Navi Mumbai?",
        a: "Yes, Biolume in Vashi offers it for suitable cases. Whether a laser is enough depends on whether bone needs reshaping, which an examination and X-ray will show."
      },
      {
        q: "What can I eat after crown lengthening?",
        a: "Stick to soft food such as dal rice, curd, idli and mashed vegetables for the first few days. Avoid very hot, spicy or crunchy food until the area is comfortable."
      },
      {
        q: "Can the gum grow back after crown lengthening?",
        a: "A little, yes. How much varies with your gum type and how much room was made above the bone, which is why your dentist rechecks the gum line before the final crown."
      },
      {
        q: "Can I go to work the next day?",
        a: "Many people with a desk job can. If your work involves heavy lifting or a lot of talking, ask about taking a day or two."
      },
      {
        q: "What does crown lengthening cost in Vashi?",
        a: "It depends on the number of teeth and whether bone work is needed. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation."
      }
    ]
  },
  {
    slug: "loose-dentures-vashi",
    title: "Loose Dentures in Vashi? How to Tell If You Need a Reline, a New Set or Implants",
    excerpt: "Why a denture that once fitted starts to move, and how to decide between relining it, replacing it or anchoring it on implants.",
    metaTitle: "Loose Dentures in Vashi: Reline or Replace? | Biolume Dental",
    metaDescription: "Loose dentures in Vashi: when a reline is enough, when you need a new set, and when implants make sense. Book a denture check at Biolume, Sector 19D.",
    isoDate: "2026-12-23",
    dateDisplay: "December 23, 2026",
    reviewedDisplay: "December 23, 2026",
    heroImage: {
      src: "/images/blog/loose-dentures-vashi-hero.jpg",
      alt: "Loose dentures Vashi: dentist showing a patient her denture",
      photographer: "Gustavo Fring",
      photographerUrl: "https://www.pexels.com/@gustavo-fring"
    },
    content: [
      {
        type: "p",
        text: "Your denture slipped while you were halfway through a roti, or it clicked when you laughed. That's usually the point where people stop and wonder whether it's time for a new one."
      },
      {
        type: "p",
        text: "A loose denture has three common fixes: adjust or reline what you have, replace it, or anchor it on implants. Which one fits depends on the denture, your gums and how much it bothers you. At Biolume Dental Care in Sector 19D, Vashi, that's what Dr. Dishani Chordia works out with you at a check."
      },
      {
        type: "h2",
        text: "Why does a denture that fitted well start to move?"
      },
      {
        type: "p",
        text: "Mostly because your mouth changes and the denture doesn't."
      },
      {
        type: "p",
        text: "A denture sits on your gums, and the gum and bone underneath slowly shrink once the teeth are gone. The plastic stays the same shape, so a gap opens up and the denture starts to rock. The lower one moves first, because it has less to hold on to and your tongue pushes against it."
      },
      {
        type: "p",
        text: "You're far from the only one. The [WHO oral health fact sheet, updated on 17 March 2025](https://www.who.int/news-room/fact-sheets/detail/oral-health), estimates that almost 7% of people aged 20 or older have lost all their natural teeth. Among people aged 60 or older, the figure is 23%."
      },
      {
        type: "p",
        text: "That's a global estimate, not a Vashi one. It does tell me that wearing a full denture is ordinary, and that a loose one is a common problem rather than something you did wrong."
      },
      {
        type: "p",
        text: "The denture itself can wear too. Teeth flatten with years of chewing, and a crack or a repaired break changes the fit. Weight loss or illness can change your gums quickly, so a denture that was fine last year may not be now."
      },
      {
        type: "h2",
        text: "Reline, new set or implants: which one fits you?"
      },
      {
        type: "p",
        text: "Here's how I think about it, starting with the cheapest and simplest option."
      },
      {
        type: "ul",
        items: [
          "Adjust or reline: the denture is in good shape, the teeth aren't badly worn and the only problem is a looser fit or a sore spot. A reline refits the underside to your gums as they are now.",
          "Replace the denture: the teeth are worn flat, the base has cracked or been mended more than once, or the bite no longer meets properly. Relining a worn-out denture only puts a new lining on an old problem.",
          "Implant-supported denture: you've had the denture adjusted or relined and the lower one still lifts when you talk or chew. Implants give it something solid to clip on to."
        ]
      },
      {
        type: "p",
        text: "I'd always try the simple option first, if the denture deserves it. Relining a sound denture is a small job. Moving straight to implants because a denture feels loose, without checking whether a reline would do, isn't a plan I'd put to you."
      },
      {
        type: "p",
        text: "Implants are different when the lower denture is the trouble."
      },
      {
        type: "p",
        text: "A [2026 meta-analysis in the International Dental Journal](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475214/) pooled 21 randomised trials with 1,452 toothless adults. Across the trials, their average ages ranged from 65 to 75. Implant-supported dentures came out ahead of conventional ones on patient-reported and functional measures, especially those related to chewing and oral function."
      },
      {
        type: "p",
        text: "The authors are open about the limits. The trials differed a lot from one another, and the review did not grade how certain the overall evidence is. So I read it as a strong hint, not a promise that implants will suit every mouth."
      },
      {
        type: "p",
        text: "In my view the lower denture is where implants earn their cost. An upper denture is held by suction against the roof of your mouth and often stays put. The lower has no such help."
      },
      {
        type: "p",
        text: "Implants need enough bone, and some mouths need gum treatment or a graft first. That's why we start with a scan and an examination, as described in our guide to [implant planning with a 3D scan](/blog/implant-planning-3d-scan-vashi/). Our [dental implants page](/services/dental-implants-vashi-navi-mumbai/) covers the treatment itself."
      },
      {
        type: "p",
        text: "Not every loose denture needs any of this. If it only moves a little, and you've learned to live with it, you can leave it alone. I'd only want to see it sooner if it's causing sores, or you're avoiding foods you used to enjoy."
      },
      {
        type: "h2",
        text: "Is denture adhesive a fix?"
      },
      {
        type: "p",
        text: "A little adhesive for a special dinner is fine. It's a plaster, though, not a repair."
      },
      {
        type: "p",
        text: "If you need a thick layer every day just to keep the denture in, I'd take that as a sign the fit has changed. Adhesive can also hide a rocking denture that is rubbing a sore patch into your gum."
      },
      {
        type: "p",
        text: "Soak it, clean it and leave it out at night, as you were shown when you got it. Skip the home fixes with superglue or a file. A denture that has been filed down at home is usually harder to refit than one that has been left alone."
      },
      {
        type: "h2",
        text: "When to come in, and when to wait"
      },
      {
        type: "p",
        text: "Come in soon if a sore spot hasn't settled after a couple of weeks. A patch under a denture that stays raw, white or ulcerated is worth showing someone, and our guide to [mouth ulcers](/blog/mouth-ulcer-treatment-vashi/) explains why."
      },
      {
        type: "p",
        text: "Also book a check if the denture has cracked, if it clicks or slides when you speak, or if you're skipping foods because of it. Don't wait until the denture is falling out in public."
      },
      {
        type: "p",
        text: "You don't need to rush if the fit is only slightly off and nothing hurts. A yearly check is a sensible habit even then, because gums keep changing quietly."
      },
      {
        type: "p",
        text: "Bring the denture you wear, and any older set you've kept in a drawer. Comparing the two shows how your mouth has changed, and it helps to know which foods give you trouble. Wear the denture to the visit, even if it's loose, so we can see how it moves."
      },
      {
        type: "p",
        text: "At the visit, Dr. Chordia will look at the denture and your gums, and ask how it behaves when you eat and speak. She'll explain whether a reline, a new set or implants fits you, in plain words, and nothing starts until you agree."
      },
      {
        type: "p",
        text: "Biolume Dental Care is at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. We're open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment. Book a denture check through our [contact page](/contact/)."
      }
    ],
    faqs: [
      {
        q: "Why is my lower denture loose but my upper one fine?",
        a: "The upper denture has the roof of your mouth to seal against, which holds it by suction. The lower has a smaller base and your tongue moving around it, so it slips more easily."
      },
      {
        q: "Can loose dentures be tightened?",
        a: "Often, yes. Adjusting or relining the underside can bring a sound denture back to your gums. If the teeth are worn or the base is cracked, a new set is usually a better use of your money."
      },
      {
        q: "How long do dentures last?",
        a: "There's no fixed number. It depends on how fast your gums change, how the denture is looked after and how much it is used. A check every year tells you whether yours still fits."
      },
      {
        q: "Is it safe to use denture adhesive every day?",
        a: "Occasional use is fine. If you rely on it daily to keep the denture in place, that suggests the fit needs a look rather than more adhesive."
      },
      {
        q: "Can I get implants if I already wear dentures?",
        a: "Often you can, and your existing denture may sometimes be adapted. It depends on the bone under your gums, which a scan and examination will show."
      },
      {
        q: "What does it cost to fix a loose denture in Vashi?",
        a: "It depends on whether you need an adjustment, a reline, a new denture or implants. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation."
      }
    ]
  },
  {
    slug: "teeth-moved-after-braces-vashi",
    title: "Teeth Moved After Braces? What to Do About It in Vashi",
    excerpt: "Found your old retainer and it no longer sits right? What the fit is telling you, what not to do, and when to get your teeth checked.",
    metaTitle: "Teeth Moved After Braces in Vashi? | Biolume Dental Care",
    metaDescription: "Teeth moved after braces? See what a tight or loose retainer means and when to get it checked at Biolume Dental Care, Vashi. Book a consultation.",
    isoDate: "2026-12-30",
    dateDisplay: "December 30, 2026",
    reviewedDisplay: "December 30, 2026",
    heroImage: {
      src: "/images/blog/teeth-moved-after-braces-vashi-hero.jpg",
      alt: "Teeth moved after braces Vashi: woman holding a clear dental tray",
      photographer: "Arvind Philomin",
      photographerUrl: "https://www.pexels.com/@arvind-philomin-187831830"
    },
    content: [
      {
        type: "p",
        text: "You're clearing out a drawer and there it is: your old retainer. You slip it in for old times' sake, and it pinches."
      },
      {
        type: "p",
        text: "If your teeth have moved after braces, don't force the retainer back on."
      },
      {
        type: "p",
        text: "A poor fit needs a check, especially if it won't seat fully. At Biolume Dental Care in Sector 19D, Vashi, Dr. Dishani Chordia looks at your teeth, bite and retainer before suggesting anything."
      },
      {
        type: "p",
        text: "Some of you will need very little. Some will want the teeth straightened again. The fit of that retainer is a useful first clue."
      },
      {
        type: "h2",
        text: "Is your retainer not fitting, or just a bit snug?"
      },
      {
        type: "p",
        text: "A snug retainer and a retainer that won't go on are two different problems. [The American Association of Orthodontists](https://aaoinfo.org/whats-trending/my-retainer-feels-tight-can-i-still-wear-it/) says a tight one doesn't always mean your teeth moved. The retainer itself can warp, especially after hot water or a day in a hot car."
      },
      {
        type: "p",
        text: "Here's a quick way to sort yourself. It doesn't replace an examination, but it tells you how soon to book."
      },
      {
        type: "ul",
        items: [
          "Seats fully and feels a little snug: follow the wear instructions your orthodontist gave you. If it doesn't settle quickly, or it gets worse, book a check.",
          "Stops partway, rocks or pops off: stop trying. Book a visit and bring it with you.",
          "Cracked, warped or with a bent wire: don't wear it until someone has looked at it.",
          "Bonded wire behind your teeth has come loose or feels sharp: book soon, even if your teeth still look straight. Don't pull at it."
        ]
      },
      {
        type: "p",
        text: "I wouldn't force a tight retainer in, however much you'd like to win that argument. The same guidance warns that pushing or biting it into place can crack clear plastic or damage wires. It can also hurt."
      },
      {
        type: "p",
        text: "And please don't reshape it at home with hot water. That turns one problem into two."
      },
      {
        type: "p",
        text: "A bonded retainer deserves its own word. It can let go from one tooth while staying stuck to the others, so you may not notice straight away. Run your tongue along it now and then, and get any catch or gap looked at."
      },
      {
        type: "p",
        text: "Even fixed retainers aren't fit and forget. In a [2024 trial in the European Journal of Orthodontics](https://academic.oup.com/ejo/article/46/1/cjad079/7505282), failure rates within two years were 21.4%, 28.6% and 33.3%. Each rate was for a different way of making the retainer. It was small, with 43 patients returning, and the differences weren't statistically significant."
      },
      {
        type: "p",
        text: "For you, the lesson is simple. A wire you can't see still needs checking."
      },
      {
        type: "h2",
        text: "Can an old retainer move your teeth back?"
      },
      {
        type: "p",
        text: "Don't count on it. A retainer is made to hold teeth where they were on the day it was fitted, not to straighten them again."
      },
      {
        type: "p",
        text: "If it still seats fully with mild pressure, a very small change may settle. Anything more than that needs a proper plan, because teeth have to be moved in a controlled way. An old tray being squeezed on at night isn't that."
      },
      {
        type: "p",
        text: "It also helps to ask why they moved. Often the retainer was worn less and less until it lived in the drawer. Teeth can also drift with age, and gum disease or grinding can play a part."
      },
      {
        type: "p",
        text: "What I look at first is the gums. If they bleed or a tooth feels loose, straightening can wait until that's sorted. Moving teeth in unhealthy gums isn't something I'd suggest."
      },
      {
        type: "p",
        text: "Then comes the bite. A front tooth that has twisted a little is one thing. Teeth that now meet differently when you chew are another, and that changes what's sensible."
      },
      {
        type: "p",
        text: "After that, you usually have three routes:"
      },
      {
        type: "p",
        text: "The first is to hold things where they are with a new retainer. The second is a short course of aligners or braces for a small relapse. The third is fuller treatment, if the bite has changed."
      },
      {
        type: "p",
        text: "In my view, a small shift that doesn't bother you may only need holding. Not every crooked millimetre needs treatment. If you like your smile, your gums are healthy and you can clean between the teeth, keeping them as they are is a fair choice."
      },
      {
        type: "p",
        text: "If you do want them straightened, our [braces and aligners page](/services/orthodontics-braces-aligners-vashi-navi-mumbai/) explains both options. Digital scans are used for planning, so there are no messy impression trays. If it's colour or a chipped edge that bothers you more than position, start with our guide to [whitening, bonding and veneers](/blog/cosmetic-dentist-vashi-whitening-bonding-veneers/)."
      },
      {
        type: "h2",
        text: "What happens next, and how to keep them there"
      },
      {
        type: "p",
        text: "Bring the retainer, even the one that doesn't fit. Bring old photos, scans or treatment records if you have them. A photo from the week your braces came off shows more than memory does."
      },
      {
        type: "p",
        text: "At the visit, Dr. Chordia examines your teeth, gums and bite and asks what has changed for you, then explains which route fits and why. Nothing starts until you agree."
      },
      {
        type: "p",
        text: "Once your teeth are where you want them, retention is the part that lasts. [Nottingham University Hospitals](https://nuh.nhs.uk/orthodontics-retainers) advises its patients to wear removable retainers every night for the first year, then on alternate nights. It says to carry on if you want straight teeth. Your orthodontist's instructions come first."
      },
      {
        type: "p",
        text: "My honest advice is to wear it for as long as you want your teeth to stay put."
      },
      {
        type: "p",
        text: "Which retainer is better? A [2026 review in the journal Oral](https://www.mdpi.com/2673-6373/6/6/154) looked at 16 studies. In one five-year trial it describes, lower front teeth were more irregular with a clear removable retainer than with a bonded one, by 0.9 mm."
      },
      {
        type: "p",
        text: "That doesn't make a bonded wire right for everyone. The same review found the evidence too thin to name the best wear schedule. A wire also needs careful cleaning around it, while a removable tray only works on the nights it's in your mouth."
      },
      {
        type: "p",
        text: "I'd choose with your habits in mind. If you know you'll lose a tray, say so. It's a more useful thing to tell me than a promise to be good."
      },
      {
        type: "p",
        text: "A few habits protect a removable retainer. Keep it in its case, away from heat, and clean it as you were shown. A retainer wrapped in a tissue at a restaurant has a short life expectancy."
      },
      {
        type: "p",
        text: "You don't need to come in if your retainer fits as it always has, nothing is cracked and your teeth look and feel the same. Carry on wearing it, and mention it at your next routine check."
      },
      {
        type: "p",
        text: "If something has changed, we're at Shop No. 10, 2nd Floor, Aykon, Palm Beach Road, above Zudio/Reliance Digital, Phase 2, Sector 19D, Vashi, Navi Mumbai 400703. Biolume Dental Care is open Monday to Saturday, 10 AM to 8 PM, and Sundays by appointment."
      },
      {
        type: "p",
        text: "Book a visit through our [contact page](/contact/)."
      }
    ],
    faqs: [
      {
        q: "How long should you wear a retainer after braces?",
        a: "Your orthodontist sets the schedule. Many are asked to wear a removable one nightly at first and less often later. To keep teeth straight, plan on long-term wear."
      },
      {
        q: "Can teeth shift after aligners too?",
        a: "Yes. Aligners and braces both move teeth, and both need retention afterwards. Finishing your last tray isn't the end of the job."
      },
      {
        q: "What should you do if a fixed retainer breaks?",
        a: "Book a visit soon and avoid pulling or bending the wire. If it's sharp, orthodontic wax can cover the end until you're seen. Keep any piece that comes off."
      },
      {
        q: "Can adults get braces a second time?",
        a: "Often, yes. It depends on your gums, bone, bite and how far the teeth have moved. An examination shows whether a short course is enough."
      },
      {
        q: "What does it cost to fix teeth that have moved in Vashi?",
        a: "It depends on whether you need a new retainer, a short course or fuller treatment. The exact cost varies from patient to patient, and Dr. Chordia confirms it after the consultation."
      }
    ]
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
