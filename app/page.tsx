import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Brain,
  FileText,
  Globe2,
  GraduationCap,
  Image as ImageIcon,
  Languages,
  Mic,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap
} from "lucide-react";

const appUrl = "https://jeystudy.app/";

const navigation = [
  ["Features", "#features"],
  ["How it works", "#how"],
  ["AI tutors", "#tutors"],
  ["Study guides", "#guides"],
  ["Pricing", "#pricing"],
  ["About", "#about"],
  ["FAQs", "#faq"]
];

const features = [
  {
    icon: Brain,
    number: "01",
    title: "A clearer way through tricky topics",
    text: "Ask Jey questions about homework, research or challenging topics and get clear, helpful explanations to support your learning."
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Notes that make revision easier",
    text: "Work through your learning material with Jey and turn what you are studying into useful revision content."
  },
  {
    icon: FileText,
    number: "03",
    title: "Bring your own material",
    text: "Bring your learning material into the conversation. Jey can help you work with uploaded documents, notes and study resources."
  },
  {
    icon: Zap,
    number: "04",
    title: "Practise what you have learned",
    text: "Practise with AI-generated quizzes and flashcards to reinforce understanding and revision."
  },
  {
    icon: Languages,
    number: "05",
    title: "Learning across languages",
    text: "Explore talking AI tutors and language support, including the 11 official languages of South Africa."
  },
  {
    icon: Mic,
    number: "06",
    title: "A more flexible way to ask",
    text: "Ask questions using your voice and listen to spoken responses for a more flexible learning experience."
  },
  {
    icon: ImageIcon,
    number: "07",
    title: "Visual ways to explore ideas",
    text: "Use AI-generated educational imagery to help make ideas and concepts easier to explore."
  },
  {
    icon: FileText,
    number: "08",
    title: "Take eligible work with you",
    text: "Save eligible study content, including quizzes and answers, as downloadable PDFs on supported plans."
  },
  {
    icon: Smartphone,
    number: "09",
    title: "Study across your devices",
    text: "Access JeyStudy from your phone, tablet or computer and fit learning around your day."
  }
];

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "A place to start learning",
    items: [
      "Chat with Jey for research, homework and quizzes",
      "Standard AI model",
      "Free chat history is removed after 7 days of inactivity"
    ]
  },
  {
    name: "Standard",
    price: "$15",
    description: "More room for your learning",
    items: [
      "Everything in Free",
      "Unlimited conversation history",
      "Advanced AI model",
      "PDF exports for quizzes and answers"
    ]
  },
  {
    name: "Pro",
    price: "$25",
    description: "More capable study support",
    items: [
      "Everything in Standard",
      "Top-tier AI model",
      "Priority responses",
      "Early access to new features"
    ]
  },
  {
    name: "Extended",
    price: "$35",
    description: "More structured study support",
    items: [
      "Everything in Pro",
      "Personal AI study plans",
      "Unlimited chats with Gemini 3 Flash",
      "Faster responses during peak study hours",
      "Bonus quiz packs"
    ]
  },
  {
    name: "Super Pro",
    price: "$50",
    description: "The most comprehensive tier",
    items: [
      "Everything in Extended",
      "Fastest Gemini 3 Flash responses",
      "Unlimited PDF exports",
      "Early access to new Jey features"
    ]
  }
];

const faqs = [
  [
    "What is JeyStudy?",
    "JeyStudy is an AI-powered study and learning companion designed to help students ask questions, work through learning material, understand difficult topics and practise what they have learned."
  ],
  [
    "Can Jey help with homework?",
    "Yes. You can ask Jey questions about homework and subjects you are studying. Use the explanations to work through the topic and build your understanding."
  ],
  [
    "Can I upload my notes or documents?",
    "Yes. Attach Word files, PDFs, photos, notes or text files. Jey can work through the material line by line and point to the relevant lines."
  ],
  [
    "Can Jey create quizzes and flashcards?",
    "Yes. Turn a chat, Word or text file, or pasted notes into marked multiple-choice quizzes or flip-card flashcards."
  ],
  [
    "Does JeyStudy support different languages?",
    "JeyStudy lists talking AI tutors in 45 languages, including all 11 official South African languages. Jey (English) is free; individual tutor lesson prices are shown on the tutor pages."
  ],
  [
    "Can I speak to Jey?",
    "Yes. Tap the microphone to ask your question aloud. Jey can read the answer aloud too."
  ],
  [
    "Is there a free option?",
    "Yes. Chatting with Jey is unlimited on every plan. The Free plan includes the standard AI model and chat for research, homework and quizzes. Jey, the English AI tutor, is free. A 7-day unlimited-history trial is also available without a card or automatic payment."
  ],
  [
    "What do paid plans include?",
    "Paid plans offer different combinations of AI models, conversation history, priority responses, study plans, quiz packs and PDF exports. Check the live pricing page for current inclusions."
  ],
  [
    "Can I cancel or request a refund?",
    "The published refund policy offers a 14-day money-back guarantee for Pro subscriptions. You can cancel at any time and retain Pro access until the end of the billing period. Review the official policy for the refund process and eligibility."
  ],
  [
    "How do I contact support?",
    "Use the JeyStudy Help page or contact the team at jeystudy78@gmail.com. WhatsApp support is listed as +27 68 752 6864."
  ]
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="JeyStudy home">
      <Image
        className="brandmark"
        src="/images/jey-logo.png"
        alt=""
        width={52}
        height={52}
        priority
      />
      <span className="brandcopy">
        JEYSTUDY
        <small>LEARN SMART. LIVE BRIGHT.</small>
      </span>
    </a>
  );
}

function Button({
  href,
  children,
  outline = false
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <a className={`btn ${outline ? "btnLine" : "btnGold"}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="nav">
        <div className="wrap navin">
          <Brand />
          <nav className="links" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <Button href={appUrl}>Start learning</Button>
          <details className="mobileMenu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
            </summary>
            <nav className="mobileLinks" aria-label="Mobile navigation">
              {navigation.map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
              <a className="mobileAppLink" href={appUrl}>
                Open Jey <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero anchor" id="home">
        <div className="wrap heroGrid">
          <div className="heroCopy">
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Your future starts with JeyStudy
            </div>
            <h1>
              A little help can
              <br />
              change how you
              <br />
              <span>learn.</span>
            </h1>
            <p className="heroText">
              Struggling with homework? Need notes fast? Meet Jey — your AI
              study companion, ready to help you understand more, practise
              smarter and make learning feel easier.
            </p>
            <div className="actions">
              <Button href={appUrl}>Start learning free</Button>
              <Button href="#features" outline>
                Explore JeyStudy
              </Button>
            </div>
            <p className="micro">
              One platform. Countless learning opportunities. A brighter
              future.
            </p>
          </div>
          <div className="heroArtwork">
            <div className="artworkMeta">
              <span>MEET YOUR STUDY COMPANION</span>
              <span>01 — 09</span>
            </div>
            <Image
              className="heroLogo"
              src="/images/jey-logo.png"
              alt="Jey, the JeyStudy AI study companion, inside a gold shield"
              width={646}
              height={641}
              priority
            />
            <div className="artworkCaption">
              <Sparkles aria-hidden="true" size={16} />
              <span>Meet Jey — your AI study bestie.</span>
            </div>
          </div>
          <a className="scrollCue" href="#features">
            <span>Discover a smarter way to study</span>
            <ArrowDown aria-hidden="true" size={15} />
          </a>
        </div>
      </section>

      <section className="proofBar" aria-label="JeyStudy highlights">
        <div className="wrap proofItems">
          <span>
            <GraduationCap aria-hidden="true" /> Made for learners
          </span>
          <span>
            <Globe2 aria-hidden="true" /> Students worldwide
          </span>
          <span>
            <Brain aria-hidden="true" /> AI-powered study support
          </span>
          <span>
            <ShieldCheck aria-hidden="true" /> Learn at your pace
          </span>
        </div>
      </section>

      <section className="section featuresSection anchor" id="features">
        <div className="wrap">
          <div className="sectionIntro featureIntro">
            <div>
              <div className="eyebrow">
                <span className="eyebrowLine" />
                One companion. Many ways to grow.
              </div>
              <h2>
                Make room for
                <br />
                <span className="gold">understanding.</span>
              </h2>
            </div>
            <p className="lead">
              From a quick question to focused revision, Jey brings helpful AI
              learning tools together so you can explore ideas, understand
              topics and practise your knowledge.
            </p>
          </div>
          <div className="featureList">
            {features.map(({ icon: Icon, number, title, text }) => (
              <article className="feature" key={number}>
                <span className="featureNumber">{number}</span>
                <span className="featureIcon">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ArrowUpRight
                  className="featureArrow"
                  aria-hidden="true"
                  size={17}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section howSection anchor" id="how">
        <div className="wrap howGrid">
          <div className="howCopy">
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Simple to get started
            </div>
            <h2>
              Find your
              <br />
              <span className="gold">learning rhythm.</span>
            </h2>
            <p className="lead">
              Whether you prefer typing, speaking or working from your own
              notes, Jey helps you get into the learning process.
            </p>
            <Button href={appUrl}>Try JeyStudy</Button>
          </div>
          <div className="steps">
            <article className="step">
              <span className="stepNumber">01</span>
              <div>
                <h3>Ask Jey</h3>
                <p>
                  Type a question, use your voice or bring learning material
                  into your session.
                </p>
              </div>
            </article>
            <article className="step">
              <span className="stepNumber">02</span>
              <div>
                <h3>Learn and understand</h3>
                <p>
                  Explore clear explanations and helpful learning support for
                  the topic at hand.
                </p>
              </div>
            </article>
            <article className="step">
              <span className="stepNumber">03</span>
              <div>
                <h3>Practise and improve</h3>
                <p>
                  Use quizzes and flashcards to revisit key ideas and strengthen
                  your understanding.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section tutorsSection anchor" id="tutors">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Language should open doors
            </div>
            <h2>
              Learning that
              <br />
              speaks <span className="gold">your language.</span>
            </h2>
            <p className="lead">
              Explore JeyStudy&apos;s talking AI tutor experience and discover
              a more personal way to learn. JeyStudy lists 45 language tutors,
              including all 11 official South African languages and
              international languages. Jey (English) is free; individual tutor
              lesson prices are shown on the tutor pages.
            </p>
            <p className="lead">
              Find the available tutors, languages and current options on the
              official JeyStudy tutor page.
            </p>
            <Button href="https://jeystudy.app/tutors">Explore AI tutors</Button>
          </div>
          <div className="languagePanel">
            <div className="languagePanelTop">
              <span className="featureIcon">
                <Languages aria-hidden="true" size={22} />
              </span>
              <span>11 OFFICIAL SOUTH AFRICAN LANGUAGES</span>
            </div>
            <h3>Start with a language that feels familiar.</h3>
            <div className="languageList">
              {[
                "isiZulu",
                "isiXhosa",
                "Afrikaans",
                "Sesotho",
                "Setswana",
                "Sepedi",
                "siSwati",
                "Tshivenda",
                "itsonga",
                "isiNdebele",
                "English"
              ].map((language) => (
                <span key={language}>{language}</span>
              ))}
            </div>
            <a className="textLink" href="https://jeystudy.app/tutors">
              Find your tutor <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section guidesSection anchor" id="guides">
        <div className="wrap guidesGrid">
          <div className="guideIndex">
            <BookOpen aria-hidden="true" size={30} strokeWidth={1.4} />
            <span>THE JeySTUDY FIELD NOTES</span>
            <span className="guideIndexNumber">01—06</span>
          </div>
          <div>
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Keep building your knowledge
            </div>
            <h2>
              Good habits make
              <br />
              <span className="gold">great progress.</span>
            </h2>
            <p className="lead">
              Explore free guides covering effective study habits, exam
              preparation strategies, online quizzes and practice questions,
              revision methods, responsible AI use, and study resources for
              South African learners. Topics include active recall, spaced
              practice, past papers, revision timetables and studying on
              limited data.
            </p>
            <Button href="https://jeystudy.app/guides">Explore study guides</Button>
          </div>
        </div>
      </section>

      <section className="section aboutSection anchor" id="about">
        <div className="wrap">
          <div className="eyebrow">
            <span className="eyebrowLine" />
            Our purpose
          </div>
          <div className="aboutIntro">
            <h2>
              Here for every
              <br />
              <span className="gold">kind of learner.</span>
            </h2>
            <p className="lead">
              Learning support that meets you where you are — and makes room
              for wherever you want to go next.
            </p>
          </div>
          <div className="aboutDetails">
            <article>
              <span className="aboutNumber">01 / OUR WHY</span>
              <GraduationCap aria-hidden="true" size={24} />
              <h3>Jey is here for YOU</h3>
              <p>
                JeyStudy began with the aim of supporting students
                academically. It is also designed for companies, businesses,
                industries and anyone learning something new — from a language
                or trade to a hobby or subject that has always felt difficult.
                Jey explains, not just answers.
              </p>
            </article>
            <article>
              <span className="aboutNumber">02 / OUR ROOTS</span>
              <Globe2 aria-hidden="true" size={24} />
              <h3>South African roots. A worldwide invitation.</h3>
              <p>
                JeyStudy welcomes learners in South Africa and internationally.
                Its multilingual direction reflects a commitment to making
                AI-supported learning accessible across languages and learning
                journeys. JeyStudy is an independent app and is not affiliated
                with any school, university or government department.
              </p>
            </article>
          </div>
          <a className="textLink aboutLink" href="https://jeystudy.app/about">
            Read more about JeyStudy{" "}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </section>

      <section className="section pricingSection anchor" id="pricing">
        <div className="wrap">
          <div className="sectionIntro pricingIntro">
            <div>
              <div className="eyebrow">
                <span className="eyebrowLine" />
                Choose the learning plan that suits you
              </div>
              <h2>
                Start free.
                <br />
                <span className="gold">Grow with Jey.</span>
              </h2>
            </div>
            <p className="lead">
              The official JeyStudy pricing page lists a free option and four
              paid plans. Compare the current features and subscription terms
              before choosing.
            </p>
          </div>
          <div className="plans">
            {plans.map((plan, index) => (
              <article
                className={`plan${index === 1 ? " featured" : ""}`}
                key={plan.name}
              >
                <div className="planHeading">
                  <span className="planName">{plan.name}</span>
                  {index === 1 && <span className="planNote">POPULAR</span>}
                </div>
                <div className="price">
                  {plan.price}
                  {index > 0 && <small> / month</small>}
                </div>
                <p className="planDescription">{plan.description}</p>
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Button href="https://jeystudy.app/pricing" outline>
                  View plan
                </Button>
              </article>
            ))}
          </div>
          <p className="note">
            A 7-day free history trial is available: no card and no automatic
            payment; it includes unlimited conversation history only, not other
            paid features. After the trial, free chats expire after 7 days of
            inactivity unless you upgrade. Cancel anytime; upgrades and
            downgrades take effect immediately with prorated billing. Prices are
            USD. Check the live pricing page for the latest terms.
          </p>
        </div>
      </section>

      <section className="section faqSection anchor" id="faq">
        <div className="wrap faqGrid">
          <div>
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Need to know more?
            </div>
            <h2>
              A few things
              <br />
              you might <span className="gold">wonder.</span>
            </h2>
            <p className="lead">
              Here are a few useful starting points. For the latest product
              details and account-specific help, visit the official JeyStudy
              help centre.
            </p>
            <Button href="https://jeystudy.app/help" outline>
              Visit help centre
            </Button>
          </div>
          <div className="faqList">
            {faqs.map(([question, answer]) => (
              <details className="faq" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closingSection">
        <div className="wrap closingInner">
          <div>
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Your invitation starts here
            </div>
            <h2>
              Don&apos;t just study harder.
              <br />
              <span className="gold">Study smarter with JeyStudy.</span>
            </h2>
            <p className="lead">
              Ask questions. Discover answers. Build confidence. Take the next
              step in your learning journey.
            </p>
          </div>
          <Button href={appUrl}>Start learning with Jey</Button>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footgrid">
            <div className="footerBrand">
              <Brand />
              <p>
                JeyStudy — Empowering Students. Inspiring Excellence. Your
                AI-powered study companion.
              </p>
              <a
                href="https://www.facebook.com/p/JeyStudy-New-App-61594925403720/"
                target="_blank"
                rel="noreferrer"
              >
                Follow JeyStudy on Facebook ↗
              </a>
            </div>
            <div>
              <h3>Discover</h3>
              <a href="#features">Features</a>
              <a href="#tutors">AI tutors</a>
              <a href="https://jeystudy.app/guides">Study guides</a>
              <a href="https://jeystudy.app/about">About JeyStudy</a>
            </div>
            <div>
              <h3>Get started</h3>
              <a href={appUrl}>Open JeyStudy app</a>
              <a href="https://jeystudy.app/pricing">Pricing</a>
              <a href="https://jeystudy.app/help">Help centre</a>
              <a href="mailto:jeystudy78@gmail.com">Email support</a>
              <a href="https://wa.me/27687526864">WhatsApp support</a>
            </div>
            <div>
              <h3>Policies</h3>
              <a href="https://jeystudy.app/terms">Terms &amp; Conditions</a>
              <a href="https://jeystudy.app/privacy">Privacy Notice</a>
              <a href="https://jeystudy.app/refund">Refund Policy</a>
            </div>
          </div>
          <div className="copyright">
            <span>© {new Date().getFullYear()} JeyStudy. All rights reserved.</span>
            <span>
              One platform. Countless learning opportunities. A brighter
              future.
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
