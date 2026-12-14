import { ArrowUpRight, BookOpen, Brain, FileText, Languages, Mic, Image as ImageIcon, GraduationCap, Sparkles, ShieldCheck, Smartphone, Globe2, Zap, Check, Menu, X, MessageCircle, Headphones, Play, Clock3 } from "lucide-react";

const appUrl = "https://jeystudy.app/";
const features = [
  { icon: Brain, number: "01", title: "Understand, don't just memorise", text: "Ask Jey about homework, research or difficult topics and work through clear explanations at your own pace." },
  { icon: FileText, number: "02", title: "Bring your own study material", text: "Upload documents, notes, photos and PDFs. Use your own learning material as the starting point for a focused conversation." },
  { icon: Zap, number: "03", title: "Turn learning into practice", text: "Create multiple-choice quizzes and flashcards to revisit important ideas and strengthen your understanding." },
  { icon: Languages, number: "04", title: "Learn across languages", text: "Explore talking AI tutors in 45 languages, including all 11 official South African languages." },
  { icon: Mic, number: "05", title: "Speak and listen", text: "Ask questions with your voice and listen to spoken responses for a more flexible learning experience." },
  { icon: Smartphone, number: "06", title: "Pick up wherever you are", text: "Access JeyStudy from your phone, tablet or computer and make learning fit around your day." }
];
const plans = [
  { name: "Free", price: "$0", desc: "A place to start learning", items: ["Chat with Jey for research, homework and quizzes", "Standard AI model", "Free chat history is removed after 7 days of inactivity"] },
  { name: "Standard", price: "$15", desc: "More room for your learning", items: ["Everything in Free", "Unlimited conversation history", "Advanced AI model", "PDF exports for quizzes and answers"] },
  { name: "Pro", price: "$25", desc: "More capable study support", items: ["Everything in Standard", "Top-tier AI model", "Priority responses", "Early access to new features"] },
  { name: "Extended", price: "$35", desc: "More structured study support", items: ["Everything in Pro", "Personal AI study plans", "Gemini 3 Flash chats", "Bonus quiz packs"] },
  { name: "Super Pro", price: "$50", desc: "The most comprehensive tier", items: ["Everything in Extended", "Fastest Gemini 3 Flash responses", "Unlimited PDF exports", "Early access to new Jey features"] }
];
const faqs = [
  ["What is JeyStudy?", "JeyStudy is an AI-powered study and learning companion designed to help students ask questions, work through learning material, understand difficult topics and practise what they have learned."],
  ["Can Jey help with homework?", "Yes. You can ask Jey questions about homework and subjects you are studying. Use the explanations to work through the topic and build your understanding."],
  ["Can I upload my notes or documents?", "Yes. Attach Word files, PDFs, photos, notes or text files. Jey can work through the material line by line and point to relevant lines."],
  ["Can Jey create quizzes and flashcards?", "Yes. Turn a chat, Word or text file, or pasted notes into marked multiple-choice quizzes or flip-card flashcards."],
  ["Does JeyStudy support different languages?", "JeyStudy lists talking AI tutors in 45 languages, including all 11 official South African languages. Jey (English) is free; individual tutor lesson prices are shown on the tutor pages."],
  ["Can I speak to Jey?", "Yes. Use the microphone to ask your question aloud. Jey can read the answer aloud too."],
  ["Is there a free option?", "Yes. The Free plan includes the standard AI model and chat for research, homework and quizzes. Jey, the English AI tutor, is free. A 7-day unlimited-history trial is also available without a card or automatic payment."],
  ["What do paid plans include?", "Paid plans offer different combinations of AI models, conversation history, priority responses, study plans, quiz packs and PDF exports. Check the live pricing page for current inclusions."],
  ["Can I cancel or request a refund?", "You can cancel at any time. The published refund policy includes a 14-day money-back guarantee for Pro subscriptions. Review the official policy for the refund process and eligibility."],
  ["How do I contact support?", "Visit the JeyStudy Help page or contact the team at jeystudy78@gmail.com. WhatsApp support is listed as +27 68 752 6864."]
];
const navItems = [["Features", "#features"], ["How it works", "#how"], ["AI tutors", "#tutors"], ["Study guides", "#guides"], ["Pricing", "#pricing"], ["About", "#about"]];
function Brand() {
  return <a className="brand" href="#home" aria-label="JeyStudy home"><span className="brand-symbol">J</span><span className="brand-type">JEYSTUDY<span>LEARN SMART. LIVE BRIGHT.</span></span></a>;
}
function Button({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return <a className={`button ${outline ? "button-outline" : "button-gold"}`} href={href}>{children}<ArrowUpRight size={16} strokeWidth={1.8}/></a>;
}
export default function Home() {
  return <main>
    <header className="site-header">
      <div className="container header-inner">
        <Brand/>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <div className="header-actions"><Button href={appUrl}>Start learning</Button></div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><Menu className="menu-open"/><X className="menu-close"/></summary>
          <nav aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={label} href={href}>{label}<ArrowUpRight size={15}/></a>)}<a className="mobile-start" href={appUrl}>Start learning <ArrowUpRight size={16}/></a><div className="mobile-legal"><a href="https://jeystudy.app/help">Help</a><a href="https://jeystudy.app/terms">Terms</a><a href="https://jeystudy.app/privacy">Privacy</a></div></nav>
        </details>
      </div>
    </header>

    <section className="hero" id="home">
      <div className="hero-grain" aria-hidden="true"/>
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> A smarter way to learn</div>
          <h1>Make room for<br/><em>what you can</em><br/><span>become.</span></h1>
          <p className="hero-description">Meet Jey — your AI study companion. Get help understanding difficult topics, turn your notes into practice and find a way of learning that works for you.</p>
          <div className="hero-actions"><Button href={appUrl}>Start learning free</Button><a className="text-link" href="#how"><span className="play-icon"><Play size={12} fill="currentColor"/></span> See how it works</a></div>
          <div className="hero-footnote"><span className="gold-dot"/> Jey (English) is free to use</div>
        </div>
        <div className="hero-art">
          <div className="art-kicker">YOUR STUDY COMPANION <span>01 / 03</span></div>
          <div className="tutor-frame"><div className="frame-corner frame-tl"/><div className="frame-corner frame-br"/><img src="https://jeystudy.app/assets/jey-tutor-3ytHeu2m.webp" alt="Jey, the JeyStudy AI tutor" fetchPriority="high"/><div className="image-caption"><span className="caption-pulse"/><span>Meet Jey</span><small>HERE WHEN YOU NEED A HAND</small></div></div>
          <div className="art-note"><Sparkles size={15}/><span>Curiosity looks good on you.</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>LEARN AT YOUR OWN PACE</span><span className="hero-bottom-rule"/><span>BUILT FOR YOUR NEXT STEP</span></div>
    </section>

    <section className="intro-strip"><div className="container intro-inner"><p>One learning companion.<br/><strong>More ways to move forward.</strong></p><div className="intro-stats"><div><span>45</span><small>LANGUAGE TUTORS</small></div><div><span>11</span><small>SA OFFICIAL LANGUAGES</small></div><div><span>24/7</span><small>LEARN ON YOUR SCHEDULE</small></div></div></div></section>

    <section className="section features-section" id="features"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> The JeyStudy experience</div><h2>More than answers.<br/><em>A better way</em> to learn.</h2></div><p className="section-intro">A collection of thoughtful tools to help you explore a subject, make sense of your material and turn understanding into progress.</p></div>
      <div className="feature-list">{features.map((f) => {const Icon=f.icon;return <article className="feature-row" key={f.number}><span className="feature-number">{f.number}</span><div className="feature-icon"><Icon size={22} strokeWidth={1.5}/></div><h3>{f.title}</h3><p>{f.text}</p><ArrowUpRight className="feature-arrow" size={19}/></article>})}</div>
    </div></section>

    <section className="how-section" id="how"><div className="container how-layout"><div className="how-heading"><div className="eyebrow"><span className="eyebrow-line"/> A simple starting point</div><h2>From “I don't get it”<br/>to <em>“I've got this.”</em></h2><p>Learning is a process. Jey helps you take the next useful step, whether that's asking a question, unpacking an explanation or checking what you've understood.</p><Button href={appUrl} outline>Try it for yourself</Button></div><div className="process"><article><span className="process-index">01</span><div><h3>Start with a question</h3><p>Type a question, speak to Jey or bring your own notes and documents into the conversation.</p></div><span className="process-mark">↗</span></article><article><span className="process-index">02</span><div><h3>Explore the explanation</h3><p>Work through the topic with AI study support and follow up wherever you need more clarity.</p></div><span className="process-mark">↗</span></article><article><span className="process-index">03</span><div><h3>Put your knowledge to work</h3><p>Revisit important ideas with quizzes and flashcards, then keep building from there.</p></div><span className="process-mark">↗</span></article></div></div></section>

    <section className="tutors-section" id="tutors"><div className="container tutor-layout"><div className="language-art"><div className="language-orbit orbit-one"/><div className="language-orbit orbit-two"/><div className="language-core"><Languages size={45} strokeWidth={1.1}/><span>HELLO</span></div><span className="language-label label-one">Sawubona</span><span className="language-label label-two">Hello</span><span className="language-label label-three">Bonjour</span><span className="language-label label-four">Molo</span><span className="language-label label-five">Dumela</span><span className="language-label label-six">Hallo</span></div><div className="tutor-copy"><div className="eyebrow"><span className="eyebrow-line"/> Learning without language barriers</div><h2>A familiar language<br/>can make all the <em>difference.</em></h2><p>Explore JeyStudy's talking AI tutors across 45 languages, including all 11 official South African languages. Whether you're more comfortable learning in isiZulu, isiXhosa, Afrikaans, Sesotho or another language, discover the tutor options available to you.</p><div className="language-chips">{["English","isiZulu","isiXhosa","Afrikaans","Sesotho","Setswana","Sepedi","siSwati","Tshivenda","itsonga","isiNdebele"].map(x=><span key={x}>{x}</span>)}</div><Button href="https://jeystudy.app/tutors">Meet the AI tutors</Button><small className="tutor-note">Jey (English) is free. Individual tutor lesson prices are listed on the tutor pages.</small></div></div></section>

    <section className="guides-section" id="guides"><div className="container guides-layout"><div className="guides-copy"><div className="eyebrow"><span className="eyebrow-line"/> Ideas worth exploring</div><h2>Good study habits.<br/><em>Stronger foundations.</em></h2><p>Build a study routine that works in real life. Explore practical guidance on exam preparation, revision methods, practice questions, responsible AI use and resources for South African learners.</p><Button href="https://jeystudy.app/guides" outline>Explore all study guides</Button></div><div className="guide-stack"><a href="https://jeystudy.app/guides" className="guide-item"><span className="guide-count">01</span><span><small>STUDY SMARTER</small><strong>Active recall & spaced practice</strong><em>Build stronger learning habits</em></span><ArrowUpRight/></a><a href="https://jeystudy.app/guides" className="guide-item"><span className="guide-count">02</span><span><small>GET EXAM READY</small><strong>Past papers & revision plans</strong><em>Prepare with a clear direction</em></span><ArrowUpRight/></a><a href="https://jeystudy.app/guides" className="guide-item"><span className="guide-count">03</span><span><small>LEARN RESPONSIBLY</small><strong>Make AI work for your learning</strong><em>Use tools thoughtfully and well</em></span><ArrowUpRight/></a></div></div></section>

    <section className="about-section" id="about"><div className="container about-layout"><div className="about-mark">J<span>.</span></div><div><div className="eyebrow"><span className="eyebrow-line"/> A little about us</div><h2>Jey is here for <em>YOU.</em></h2><p>JeyStudy began with a simple idea: learning support should meet people where they are. It's made for students, but also for anyone learning something new — a language, a trade, a subject or a skill they've always wanted to understand.</p><p>With a South African perspective and a worldwide invitation, JeyStudy brings AI-supported learning tools together in one place. Jey explains, not just answers.</p><a className="underlined-link" href="https://jeystudy.app/about">Discover the JeyStudy story <ArrowUpRight size={16}/></a></div></div></section>

    <section className="pricing-section" id="pricing"><div className="container"><div className="section-heading pricing-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> Plans that meet you where you are</div><h2>Start with free.<br/><em>Grow from there.</em></h2></div><p className="section-intro">Choose the level of study support that suits your needs. Compare current plan details on the official JeyStudy pricing page.</p></div><div className="pricing-grid">{plans.map((p,i)=><article className={`price-card ${i===2?"price-featured":""}`} key={p.name}>{i===2&&<span className="popular-label">A LITTLE MORE POWER</span>}<span className="plan-name">{p.name}</span><div className="plan-price">{p.price}<small>{i===0?"":" / month"}</small></div><p className="plan-description">{p.desc}</p><div className="plan-rule"/><ul>{p.items.map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul><a className={`plan-link ${i===2?"plan-link-gold":""}`} href="https://jeystudy.app/pricing">View {p.name} plan <ArrowUpRight size={15}/></a></article>)}</div><p className="pricing-note">Prices shown in USD per month. A 7-day unlimited-history trial is available without a card or automatic payment; it covers conversation history only, not paid features. Cancel anytime. Upgrades and downgrades take effect immediately with prorated billing. Check the official pricing page for current terms and inclusions.</p></div></section>

    <section className="faq-section" id="faq"><div className="container faq-layout"><div><div className="eyebrow"><span className="eyebrow-line"/> A few helpful answers</div><h2>Good questions.<br/><em>Clear answers.</em></h2><p>Need a hand with something else? The JeyStudy Help Centre is the best place to find more information.</p><Button href="https://jeystudy.app/help" outline>Visit the help centre</Button></div><div className="faq-list">{faqs.map(([q,a])=><details className="faq-item" key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>

    <section className="final-cta"><div className="container final-cta-inner"><div className="eyebrow"><span className="eyebrow-line"/> Your next step starts here</div><h2>Curiosity can take<br/>you <em>somewhere.</em></h2><p>Ask the question. Explore the answer. Find out what you're capable of.</p><Button href={appUrl}>Start learning with Jey <ArrowUpRight size={16}/></Button><span className="cta-foot">Jey (English) is free to use.</span></div></section>

    <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand/><p>Empowering students. Inspiring excellence. A study companion for the curious, the ambitious and everyone in between.</p><a className="social-link" href="https://www.facebook.com/p/JeyStudy-New-App-61594925403720/" target="_blank" rel="noreferrer">Follow JeyStudy on Facebook <ArrowUpRight size={14}/></a></div><div className="footer-column"><h3>Explore</h3><a href="https://jeystudy.app/guides">Study guides</a><a href="https://jeystudy.app/tutors">AI tutors</a><a href="https://jeystudy.app/about">About JeyStudy</a><a href="https://jeystudy.app/pricing">Pricing</a></div><div className="footer-column"><h3>Get support</h3><a href="https://jeystudy.app/help">Help centre</a><a href="mailto:jeystudy78@gmail.com">Email support</a><a href="https://wa.me/27687526864">WhatsApp support</a><a href={appUrl}>Open JeyStudy app</a></div><div className="footer-column"><h3>Information</h3><a href="https://jeystudy.app/terms">Terms & conditions</a><a href="https://jeystudy.app/privacy">Privacy notice</a><a href="https://jeystudy.app/refund">Refund policy</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JeyStudy. All rights reserved.</span><span>LEARN SMART. LIVE BRIGHT.</span></div></div></footer>
  </main>;
}
