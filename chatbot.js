(() => {
  const root = document.createElement("div");
  root.className = "vc-chatbot";
  root.dataset.theme = "light";
  root.innerHTML = `
    <section class="vc-chat-window" id="visioncore-chat-window" aria-label="Visioncore AI chat" aria-hidden="true" hidden>
      <header class="vc-chat-header">
        <span class="vc-chat-avatar" aria-hidden="true"><span>VC</span></span>
        <div class="vc-chat-contact">
          <strong>Visioncore AI</strong>
        </div>
        <button class="vc-chat-theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>
          <span>Dark</span>
        </button>
        <button class="vc-chat-icon-button vc-chat-close" type="button" aria-label="Close chat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>
        </button>
      </header>
      <div class="vc-chat-feed" role="log" aria-live="polite" aria-relevant="additions text" tabindex="0">
        <div class="vc-chat-message is-bot">
          <div class="vc-chat-bubble">Hi, how can I help you today?</div>
        </div>
        <div class="vc-chat-quick-replies" aria-label="Suggested messages">
          <button type="button">Services</button>
          <button type="button">Pricing &amp; Quote</button>
          <button type="button">Location</button>
          <button type="button">Contact &amp; Socials</button>
        </div>
      </div>
      <form class="vc-chat-composer">
        <input type="text" name="message" placeholder="Type a message..." aria-label="Type a message" autocomplete="off">
        <button class="vc-chat-send" type="submit" aria-label="Send message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
        </button>
      </form>
    </section>
    <div class="vc-chat-greeting">
      <button class="vc-chat-greeting-open" type="button" aria-label="Open Visioncore AI chat">Hello, what can we do today?</button>
      <button type="button" aria-label="Dismiss greeting">×</button>
    </div>
    <button class="vc-chat-launcher" type="button" aria-label="Open Visioncore AI chat" aria-controls="visioncore-chat-window" aria-expanded="false">
      <svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M39 22a16 16 0 0 1-16 16 16.7 16.7 0 0 1-6.3-1.25L8 40l2.05-8.5A16 16 0 1 1 39 22Z" fill="#FF5500" stroke="#FF5500" stroke-width="2"></path>
        <path d="M24 10v3" stroke="#FFFFFF" stroke-width="2.2"></path>
        <circle cx="24" cy="8" r="1.8" fill="#FFFFFF"></circle>
        <rect x="16" y="15" width="16" height="13" rx="4.5" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.5"></rect>
        <circle cx="20.5" cy="20.5" r="1.4" fill="#FF5500"></circle>
        <circle cx="27.5" cy="20.5" r="1.4" fill="#FF5500"></circle>
        <path d="M20.5 24.5h7" stroke="#FF5500" stroke-width="1.8"></path>
      </svg>
    </button>
  `;
  document.body.appendChild(root);

  const panel = root.querySelector(".vc-chat-window");
  const launcher = root.querySelector(".vc-chat-launcher");
  const greeting = root.querySelector(".vc-chat-greeting");
  const closeButton = root.querySelector(".vc-chat-close");
  const themeToggle = root.querySelector(".vc-chat-theme-toggle");
  const themeLabel = themeToggle.querySelector("span");
  const themeIcon = themeToggle.querySelector("svg");
  const feed = root.querySelector(".vc-chat-feed");
  const composer = root.querySelector(".vc-chat-composer");
  const input = composer.querySelector("input");
  const mobileViewportQuery = window.matchMedia("(max-width: 640px)");
  const visualViewport = window.visualViewport;
  let savedPageOverflow = null;
  let mobileCloseTimer = null;
  const pageBase = /\/services\/[^/]+\.html?$/i.test(window.location.pathname) ? "../" : "";
  const siteLink = (path) => `${pageBase}${path}`;
  const externalLink = (label, href) => ({ type: "link", label, href, external: /^https?:\/\//i.test(href) });
  const internalLink = (label, path) => ({ type: "link", label, href: siteLink(path), path, external: false });
  const lineBreak = { type: "break" };
  const sitePages = [
    { path: "index.html", title: "Home" },
    { path: "about.html", title: "About Visioncore" },
    { path: "services.html", title: "Services" },
    { path: "services/brand-identity.html", title: "Creative Strategy & Brand Identity" },
    { path: "services/web-development.html", title: "Web Development & Digital Platforms" },
    { path: "services/custom-software.html", title: "Custom Software & Mobile Engineering" },
    { path: "services/cloud-infrastructure.html", title: "Cloud, Hosting & Infrastructure" },
    { path: "services/seo-digital-marketing.html", title: "SEO, Digital Marketing & Growth Systems" },
    { path: "services/it-consulting.html", title: "IT Consulting & Digital Advisory" },
    { path: "clientele.html", title: "Clientele" },
    { path: "careers.html", title: "Careers" },
    { path: "contact.html", title: "Contact" }
  ];

  const services = [
    {
      id: "brand",
      title: "Creative Strategy & Brand Identity",
      path: "services/brand-identity.html",
      summary: "Visioncore crafts cohesive brand identities and business collateral, including brand strategy and positioning, logo design and guidelines, company profiles, stationery, and digital visuals.",
      keywords: ["brand", "branding", "identity", "creative", "logo", "company profile", "visual", "stationery", "brand guidelines"]
    },
    {
      id: "web",
      title: "Web Development & Digital Platforms",
      path: "services/web-development.html",
      summary: "Visioncore designs and builds modern, responsive websites and digital platforms tailored to how customers browse and buy, with a focus on turning visitors into inquiries.",
      keywords: ["web", "website", "websites", "development", "digital platform", "site", "online presence", "ecommerce"]
    },
    {
      id: "software",
      title: "Custom Software & Mobile Engineering",
      path: "services/custom-software.html",
      summary: "Visioncore engineers custom software, web applications, mobile apps, and business systems to solve specific operational bottlenecks.",
      keywords: ["software", "mobile", "app", "apps", "application", "engineering", "custom system", "business system", "automation"]
    },
    {
      id: "cloud",
      title: "Cloud, Hosting & Infrastructure",
      path: "services/cloud-infrastructure.html",
      summary: "Visioncore configures domains and DNS, web and cloud hosting, SSL security, custom business email, deployments, uptime monitoring, and backups.",
      keywords: ["cloud", "hosting", "host", "infrastructure", "business email", "email hosting", "server", "domain", "dns", "ssl", "backup", "deployment"]
    },
    {
      id: "growth",
      title: "SEO, Digital Marketing & Growth Systems",
      path: "services/seo-digital-marketing.html",
      summary: "Visioncore helps businesses get discovered by active buyers through Google Business Profile setup, on-page SEO, search visibility, inquiry and lead flows, and performance reviews.",
      keywords: ["seo", "digital marketing", "marketing", "search", "growth", "advertising", "visibility", "lead generation", "leads"]
    },
    {
      id: "consulting",
      title: "IT Consulting & Digital Advisory",
      path: "services/it-consulting.html",
      summary: "Visioncore provides practical digital transformation roadmaps, website and system audits, and technology and vendor guidance.",
      keywords: ["consulting", "consultancy", "advisory", "digital advisory", "it support", "technology advice", "strategy", "transformation"]
    }
  ];

  const intents = [
    { id: "pricing", keywords: ["pricing", "price", "prices", "cost", "costs", "quote", "quotation", "estimate", "budget", "how much", "payment", "pay"] },
    { id: "location", keywords: ["location", "located", "where", "harare", "zimbabwe", "africa", "headquartered", "headquarters", "based", "markets", "hours", "opening", "office"] },
    { id: "contact-socials", keywords: ["contact and socials", "contact socials", "socials and contact"] },
    { id: "socials", keywords: ["social", "socials", "facebook", "linkedin", "instagram", "social media"] },
    { id: "contact", keywords: ["contact", "phone", "call", "whatsapp", "whats app", "email", "number", "reach", "details"] },
    ...services.map((service) => ({ id: service.id, keywords: service.keywords })),
    { id: "services", keywords: ["services", "service", "offerings", "what do you do", "solutions", "what can you do", "what do you offer"] },
    { id: "about", keywords: ["about", "company", "visioncore", "background", "our story", "mission", "vision", "who are you", "what is visioncore"] },
    { id: "clientele", keywords: ["clientele", "clients", "partners", "portfolio", "customers", "who do you work with", "who do you serve", "startup", "startups", "founder", "founders", "small business", "established organization"] },
    { id: "careers", keywords: ["careers", "career", "jobs", "job", "vacancy", "vacancies", "hiring", "hire", "recruiting", "recruitment", "intern", "internship", "internships", "employment", "open positions", "cv", "resume", "talent network", "work for you", "work opportunities"] },
    { id: "contact-page", keywords: ["contact page", "contact form", "project inquiry", "send message", "start a conversation", "consultation form"] },
    { id: "home", keywords: ["home", "homepage", "website", "site"] },
    { id: "greeting", keywords: ["hello", "hi", "hey", "yo", "good morning", "good afternoon", "good evening", "mhoro", "makadini"] },
    { id: "identity", keywords: ["who are you", "what are you", "are you a bot", "are you ai", "are you an ai", "what is your name", "your name", "who am i talking to"] },
    { id: "wellbeing", keywords: ["how are you", "how are u", "how r u", "how is it going", "how are you doing", "what is up", "whats up"] },
    { id: "thanks", keywords: ["thanks", "thank you", "appreciate it", "much appreciated"] },
    { id: "farewell", keywords: ["bye", "goodbye", "see you", "talk to you later", "have a good day"] },
    { id: "website-faq", keywords: ["need a website", "why do i need a website", "business website", "website for my business", "online presence"] },
    { id: "email-faq", keywords: ["business email", "professional email", "company email", "custom email", "email address for my business"] },
    { id: "seo-faq", keywords: ["what is seo", "how does seo work", "search engine optimization", "rank on google", "get found online"] },
    { id: "branding-faq", keywords: ["what is branding", "brand identity", "build a brand", "brand for my business"] },
    { id: "software-faq", keywords: ["custom software", "software for my business", "business app", "mobile app", "automate my business", "digitize my business"] },
    { id: "domain-faq", keywords: ["domain", "domain name", "custom domain", "co zw", "web address"] },
    { id: "process", keywords: ["how do you work", "your process", "process", "steps", "project approach", "how do you approach projects", "how does a project work", "what happens after"] },
    { id: "why-visioncore", keywords: ["why choose you", "why visioncore", "what makes you different", "can we trust you", "why should i choose", "why work with you"] },
    { id: "trust", keywords: ["online trust", "trust and credibility", "build credibility", "business credibility", "look trustworthy"] },
    { id: "digital-transformation", keywords: ["digital transformation", "digitize operations", "digital systems", "digital tools"] }
  ];

  const normalize = (value) => value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/\bim\b/g, "i am")
    .replace(/\bdont\b/g, "do not")
    .replace(/\bwhats\b/g, "what is")
    .replace(/\bur\b/g, "your")
    .replace(/\bu\b/g, "you")
    .replace(/\br\b/g, "are")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const siteContentPromise = Promise.all(sitePages.map(async (page) => {
    try {
      const response = await fetch(siteLink(page.path));
      if (!response.ok) {
        console.error(`Visioncore AI could not index ${page.path}: HTTP ${response.status}`);
        return [];
      }
      const html = await response.text();
      const parsed = new DOMParser().parseFromString(html, "text/html");
      parsed.querySelectorAll("script, style, noscript, nav, header, footer, form, svg").forEach((element) => element.remove());
      return [...parsed.querySelectorAll("h1, h2, h3, h4, p, li, a, button, blockquote, summary, dt, dd")]
        .map((element) => element.textContent.trim().replace(/\s+/g, " "))
        .filter((text) => text.length > 12)
        .map((text) => ({ text, page }));
    } catch (error) {
      console.error(`Visioncore AI could not index ${page.path}:`, error);
      return [];
    }
  })).then((pageEntries) => pageEntries.flat());

  const findSiteContentReply = async (query) => {
    const ignored = new Set(["about", "after", "also", "and", "are", "can", "could", "does", "for", "from", "how", "into", "its", "our", "the", "their", "this", "that", "there", "they", "what", "when", "where", "which", "who", "with", "would", "you", "your"]);
    const terms = [...new Set(normalize(query).split(" ").filter((term) => term.length > 2 && !ignored.has(term)))];
    if (!terms.length) return null;

    const entries = await siteContentPromise;
    const ranked = entries.map((entry) => {
      const content = ` ${normalize(entry.text)} `;
      const matchedTerms = terms.filter((term) => content.includes(` ${term} `)).length;
      return { ...entry, matchedTerms, score: matchedTerms / terms.length };
    }).filter((entry) => entry.matchedTerms >= Math.min(2, terms.length))
      .sort((left, right) => right.score - left.score || right.matchedTerms - left.matchedTerms);

    const best = ranked[0];
    if (!best) return null;
    const related = ranked.find((entry) => entry.page.path === best.page.path && entry.text !== best.text && entry.score >= best.score * 0.75);
    return [
      { text: `${best.text}${related ? ` ${related.text}` : ""} ` },
      internalLink(`Read more on ${best.page.title}`, best.page.path)
    ];
  };

  let userName = "";
  let awaitingFollowUpDetails = false;
  let followUpPromptShown = false;
  const chatStorageKey = "visioncore-ai-chat-v1";
  let chatMessages = [];
  let savedChatState = null;

  try {
    const savedState = sessionStorage.getItem(chatStorageKey);
    if (savedState) {
      const parsed = JSON.parse(savedState);
      if (parsed?.version === 1 && Array.isArray(parsed.messages)) {
        savedChatState = parsed;
        chatMessages = parsed.messages;
        userName = typeof parsed.userName === "string" ? parsed.userName : "";
        awaitingFollowUpDetails = Boolean(parsed.awaitingFollowUpDetails);
        followUpPromptShown = Boolean(parsed.followUpPromptShown);
        root.dataset.theme = parsed.theme === "dark" ? "dark" : "light";
      }
    }
  } catch (error) {
    console.error("Visioncore AI could not restore its saved chat state:", error);
  }

  const persistChatState = () => {
    try {
      sessionStorage.setItem(chatStorageKey, JSON.stringify({
        version: 1,
        messages: chatMessages,
        userName,
        awaitingFollowUpDetails,
        followUpPromptShown,
        theme: root.dataset.theme === "dark" ? "dark" : "light"
      }));
    } catch (error) {
      console.error("Visioncore AI could not save its chat state:", error);
    }
  };

  const syncThemeControls = () => {
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(!dark));
    themeToggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} theme`);
    themeLabel.textContent = dark ? "Light" : "Dark";
    themeIcon.innerHTML = dark
      ? '<path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"></path>'
      : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>';
  };

  syncThemeControls();

  const extractUserName = (query) => {
    const normalized = normalize(query);
    const introduction = normalized.match(/^(?:(?:hi|hello|hey)\s+)?(?:i am|am|my name is|call me|this is)\s+([a-z]+(?:\s+[a-z]+){0,2})$/);
    if (!introduction) return "";

    const name = introduction[1];
    const reservedWords = new Set([
      "good", "fine", "great", "okay", "ok", "well", "here", "there", "from",
      "looking", "interested", "trying", "calling", "asking", "wondering", "want",
      "need", "just", "not", "happy", "sorry", "available", "new", "a", "an"
    ]);
    if (name.split(" ").some((part) => reservedWords.has(part))) return "";

    return name.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  };

  const editDistance = (left, right) => {
    const row = Array.from({ length: right.length + 1 }, (_, index) => index);
    for (let i = 1; i <= left.length; i += 1) {
      let previous = row[0];
      row[0] = i;
      for (let j = 1; j <= right.length; j += 1) {
        const old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (left[i - 1] === right[j - 1] ? 0 : 1));
        previous = old;
      }
    }
    return row[right.length];
  };

  const matchIntent = (query) => {
    const normalized = normalize(query);
    const tokens = normalized.split(" ").filter(Boolean);
    const scored = intents.map((intent, order) => {
      let score = 0;
      for (const rawKeyword of intent.keywords) {
        const keyword = normalize(rawKeyword);
        if (keyword.includes(" ")) {
          if (` ${normalized} `.includes(` ${keyword} `)) score += 4;
          continue;
        }
        if (tokens.includes(keyword)) {
          score += 2;
          continue;
        }
        if (keyword.length < 4) continue;
        const maxDistance = keyword.length >= 7 ? 2 : 1;
        if (tokens.some((token) => token.length >= 4 && Math.abs(token.length - keyword.length) <= maxDistance && editDistance(token, keyword) <= maxDistance)) score += 1;
      }
      return { id: intent.id, score, order };
    });
    return scored.sort((left, right) => right.score - left.score || left.order - right.order)[0];
  };

  const getSmallTalkReply = (query) => {
    const normalized = normalize(query);
    const smallTalk = [
      {
        id: "identity",
        patterns: ["who are you", "what are you", "are you a bot", "are you ai", "are you an ai", "are you real", "are you human", "are you a human", "what is your name", "your name", "who am i talking to"]
      },
      {
        id: "wellbeing",
        patterns: ["how are you", "how are u", "how r u", "how is it going", "how are you doing", "whats up", "what is up"]
      },
      {
        id: "thanks",
        patterns: ["thanks", "thank you", "thank you so much", "thanks a lot", "thanks again", "thx", "ty", "appreciate it", "i appreciate it", "much appreciated"]
      },
      {
        id: "acknowledgment",
        patterns: ["ok", "okay", "k", "alright", "all right", "cool"]
      },
      {
        id: "farewell",
        patterns: ["bye", "goodbye", "see you", "see you later", "talk to you later", "have a good day"]
      }
    ];

    for (const intent of smallTalk) {
      if (intent.patterns.some((phrase) => {
        const normalizedPhrase = normalize(phrase);
        return normalized === normalizedPhrase || normalized.startsWith(`${normalizedPhrase} `);
      })) {
        if (intent.id === "identity") return [
          { text: "I'm Visioncore Technologies' virtual assistant. I can help with our services, custom quotes, location, careers, and contact information." },
          lineBreak,
          internalLink("Explore all services", "services.html")
        ];
        if (intent.id === "wellbeing") return [{ text: "I’m doing great, thank you for asking! How are you doing, and how can Visioncore Technologies assist you today?" }];
        if (intent.id === "thanks") {
          if (followUpPromptShown) return [{ text: "You’re very welcome!" }];
          followUpPromptShown = true;
          awaitingFollowUpDetails = true;
          return [{ text: "You’re very welcome! If you’d like, share your name, email, or phone/WhatsApp for future follow-ups or updates." }];
        }
        if (intent.id === "acknowledgment") return [{ text: "Ok." }];
        return [{ text: "Goodbye for now! Thanks for chatting with Visioncore AI. If you need us later, we’re here to help." }];
      }
    }

    const greeting = /^(hi|hello|hey|yo|good morning|good afternoon|good evening|mhoro|makadini)( there| team)?$/.test(normalized);
    if (greeting) return [{ text: "Hi! How are you? How can we assist you today?" }];
    if (/^(i am|im) (good|fine|great|okay|ok|well)$/.test(normalized) || /^(doing|i am doing) (good|fine|great|well)$/.test(normalized)) {
      return [{ text: "Glad to hear it! How can Visioncore Technologies assist you today?" }];
    }
    return null;
  };

  const getEducationReply = (query) => {
    const normalized = normalize(query);
    const isLearningQuestion = /\b(what is|what are|what does|what makes|why|how does|how do|how can|how would|explain|meaning of|tell me about)\b/.test(normalized);
    if (!isLearningQuestion) return null;

    if (/\b(website|web site|websites|webpage|web page|web design|web development|responsive site|online presence|web presence|online trust|credibility|trust online)\b/.test(normalized) &&
      !/\b(domain|email|hosting|cloud hosting)\b/.test(normalized)) {
      return [
        { text: "A website is your business’s own digital home: a central place people can visit at any time to learn what you do, see useful information, and take the next step. It improves visibility and can turn interest into enquiries. It also builds trust: prospects can verify your business, review your real services and evidence of your work, and find consistent contact details instead of piecing together scattered information—or finding no presence at all. Visioncore builds responsive websites and digital platforms designed around customer needs and enquiries. " },
        internalLink("Explore Web Development & Digital Platforms", "services/web-development.html")
      ];
    }

    if (/\b(domain|domains|co zw|dot com|web address|website address)\b/.test(normalized)) {
      return [
        { text: "A domain name is the memorable address people type to reach a website, such as yourbusiness.co.zw or yourbusiness.com. Using a domain you control helps make your brand easier to find and gives your website and business email a consistent, professional identity. Visioncore can assist with domain registration, DNS setup, and connecting the domain to your hosting. " },
        internalLink("Explore domain and infrastructure services", "services/cloud-infrastructure.html")
      ];
    }

    if (/\b(email|emails|mailbox|mailboxes)\b/.test(normalized)) {
      return [
        { text: "Email hosting runs email accounts on a domain your business uses, for example info@yourcompany.com, rather than relying only on a generic free address. A domain-based address can look more professional and help customers recognize who is contacting them; reliable setup also matters for messages to work as intended. Visioncore sets up custom business email alongside domain, DNS, hosting, and security configuration. " },
        internalLink("Explore Cloud, Hosting & Infrastructure", "services/cloud-infrastructure.html")
      ];
    }

    if (/\b(mobile app|mobile application|web application|web app|app|apps|software|business system|business systems|business software|system development|software development|automation)\b/.test(normalized)) {
      return [
        { text: "A mobile app is software people use on a phone or tablet; custom software is built around a particular business’s tasks instead of asking the team to work around a generic tool. These can make customer tasks more convenient, support repeat engagement, or help teams manage internal workflows. Visioncore engineers custom web and mobile applications and business systems for specific operational needs. " },
        internalLink("Explore Custom Software & Mobile Engineering", "services/custom-software.html")
      ];
    }

    if (/\b(it consulting|consulting|consultant|digital advisory|advisory|digital strategy|technology advice)\b/.test(normalized)) {
      return [
        { text: "IT consulting and digital advisory means getting practical guidance on which technology choices fit your goals, systems, and constraints. It can help a business plan changes, assess existing websites or systems, and make more informed decisions before investing. Visioncore offers digital transformation roadmaps, website and system audits, and technology and vendor guidance. " },
        internalLink("Explore IT Consulting & Digital Advisory", "services/it-consulting.html")
      ];
    }

    if (/\b(brand|branding|brand identity|logo|brand strategy)\b/.test(normalized)) {
      return [
        { text: "Branding is how a business presents and positions itself so people can recognize it and understand what it offers. A consistent identity—strategy, visuals, and business materials—helps customers form a clear, credible impression. Visioncore develops brand strategy and positioning, logos and guidelines, company profiles, stationery, and digital visuals. " },
        internalLink("Explore Creative Strategy & Brand Identity", "services/brand-identity.html")
      ];
    }

    if (/\b(seo|search|google|digital marketing|marketing|visibility|leads|lead generation)\b/.test(normalized)) {
      return [
        { text: "SEO helps a business become easier to discover in search results. Digital marketing is the broader work of reaching potential customers online; together with clear inquiry paths, it can support visibility and lead generation. Visioncore offers Google Business Profile setup, on-page SEO, search visibility work, inquiry and lead-flow setup, and performance reviews. " },
        internalLink("Explore SEO, Digital Marketing & Growth Systems", "services/seo-digital-marketing.html")
      ];
    }

    if (/\b(hosting|cloud|ssl|dns|server|backup|infrastructure)\b/.test(normalized)) {
      return [
        { text: "Hosting stores and serves a website so it is available online. DNS connects a domain name to the right online services, while SSL helps secure connections to a site. Cloud and infrastructure services bring together these foundations and related support such as business email, deployment, monitoring, and backups. Visioncore can configure and manage these elements to suit a project. " },
        internalLink("Explore Cloud, Hosting & Infrastructure", "services/cloud-infrastructure.html")
      ];
    }

    if (/\b(digital transformation|digitize|digitization|digital systems|digital tools|technology transformation)\b/.test(normalized)) {
      return [
        { text: "Digital transformation is the practical use of technology to improve how an organization works, serves customers, and grows. It can involve better digital channels, systems, infrastructure, and processes—not simply adding technology for its own sake. Visioncore combines strategic consulting, software engineering, cloud infrastructure, brand positioning, and growth systems to help businesses Build, Digitize, and Grow. " },
        internalLink("Explore Visioncore’s services", "services.html")
      ];
    }

    return null;
  };

  const getProcessReply = (query) => {
    const normalized = normalize(query);
    if (/\b(why choose|why visioncore|what makes you different|can we trust you|can i trust visioncore|why should i choose|why work with you)\b/.test(normalized)) {
      return [
        { text: "Visioncore focuses on practical, business-first technology rather than one-size-fits-all packages. The work is shaped around your goals and project scope, with clear communication as requirements and decisions are agreed. Visioncore is headquartered in Harare and serves businesses across Zimbabwe, Africa, and international markets. Explore " },
        internalLink("our background", "about.html"),
        { text: " or " },
        internalLink("who we work with", "clientele.html"),
        { text: "." }
      ];
    }

    if (/\b(how do you work|how do you approach|how do you handle|how does visioncore work|how does a project work|your process|process|steps|project approach|what happens after)\b/.test(normalized)) {
      return [
        { text: "A typical project follows practical stages: first we learn about your goals, users, requirements, and scope; then we plan the approach and design; next we build and check the solution; finally we launch and can support ongoing improvements and growth. The exact work depends on the project. " },
        internalLink("Tell us about your project", "contact.html"),
        { text: " to discuss a suitable scope and quotation." }
      ];
    }
    return null;
  };

  const getContactReply = () => [
    { text: "You can reach the Visioncore Technologies team by " },
    externalLink("WhatsApp at 0790551105", "https://wa.me/263790551105"),
    { text: " or " },
    externalLink("phone at +263 79 055 1105", "tel:+263790551105"),
    { text: ", or " },
    externalLink("email at info@visioncoretechnologies.co.zw", "mailto:info@visioncoretechnologies.co.zw"),
    { text: ". You can also use our " },
    internalLink("contact page", "contact.html"),
    { text: ". Follow Visioncore Technologies on " },
    externalLink("Facebook", "https://facebook.com/Visioncoretechnologies"),
    { text: ", " },
    externalLink("LinkedIn", "https://www.linkedin.com/company/visioncore-technologies"),
    { text: ", and " },
    externalLink("Instagram", "https://www.instagram.com/visioncore_technologies"),
    { text: "." }
  ];

  const getPriorityReply = (query) => {
    const normalized = normalize(query);

    if (/\b(mission|purpose|values?|vision|what do you stand for)\b/.test(normalized)) {
      return [
        { text: "Visioncore’s mission: “To empower businesses with strategic technology consulting, reliable digital platforms, and scalable software that drive measurable growth.” Our vision: “To be the leading Digital Transformation and Technology Solutions Provider across Zimbabwe, Africa, and global markets, trusted for engineering excellence and commercial results.” Our core values are: Clarity Over Complexity — “We translate technical decisions into plain business value, recommending what works rather than unnecessary bloat”; Engineering Discipline — “From clean code to secure infrastructure, we build systems designed to perform reliably under real world pressure”; Commercial Accountability — “Every deliverable is measured against real business impact: stronger trust, faster operations, and measurable growth”; and Long Term Partnership — “We operate as an extension of your team, providing honest consulting and dependable support well beyond launch day.” " },
        internalLink("Explore our mission, vision, and values", "about.html")
      ];
    }

    const referralMention = /\b(friend|colleague|someone|somebody|person|client)\b/.test(normalized);
    const referralAction = /\b(need|needs|looking for|want|wants|seeking|refer|referring|recommend)\b/.test(normalized);
    if ((referralMention && referralAction) || /\b(referring someone|recommend visioncore to|refer someone to)\b/.test(normalized)) {
      return [
        { text: "That’s great! Tell me what they’re looking for and I can point you to the right service. I can’t pass details from this chat directly to the team, so if they’re happy to be contacted, please share our " },
        externalLink("WhatsApp (0790551105)", "https://wa.me/263790551105"),
        { text: " or " },
        externalLink("email (info@visioncoretechnologies.co.zw)", "mailto:info@visioncoretechnologies.co.zw"),
        { text: " with them, or use our " },
        internalLink("contact page", "contact.html"),
        { text: " to introduce them." }
      ];
    }

    if (/\b(how long|timeline|turnaround|how many days|how many weeks|when can we start|how fast|how soon|project duration|delivery time)\b/.test(normalized)) {
      return [
        { text: "Project timing depends on the scope, number of features or pages, design revisions, and how quickly requirements and content are shared. Once we understand what you need, the team can suggest a realistic schedule. " },
        internalLink("Request a consultation and quotation", "contact.html"),
        { text: " for a tailored timeline." }
      ];
    }

    if (/\b(get in touch|reach (the )?(your )?team|contact (the )?(your )?team|talk to someone|speak to (a )?human|speak to someone|contact details|phone number|whatsapp number|email address|how do i contact|how can i contact|how do i reach|how can i reach|how do i get in touch|how can i get in touch)\b/.test(normalized)) {
      return getContactReply();
    }

    return null;
  };

  const updateMobileViewport = () => {
    if (!mobileViewportQuery.matches || !root.classList.contains("is-mobile-open")) return;
    if (visualViewport) {
      root.style.setProperty("--vc-chat-mobile-height", `${visualViewport.height}px`);
      root.style.setProperty("--vc-chat-mobile-top", `${visualViewport.offsetTop}px`);
    } else {
      root.style.setProperty("--vc-chat-mobile-height", `${window.innerHeight}px`);
      root.style.setProperty("--vc-chat-mobile-top", "0px");
    }
    feed.scrollTop = feed.scrollHeight;
  };

  const setOpen = (open) => {
    if (mobileCloseTimer !== null) {
      window.clearTimeout(mobileCloseTimer);
      mobileCloseTimer = null;
    }

    launcher.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    if (open) {
      const mobile = mobileViewportQuery.matches;
      root.classList.toggle("is-mobile-open", mobile);
      if (mobile) {
        if (savedPageOverflow === null) {
          savedPageOverflow = {
            html: document.documentElement.style.overflow,
            body: document.body.style.overflow
          };
        }
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        updateMobileViewport();
        visualViewport?.addEventListener("resize", updateMobileViewport);
        visualViewport?.addEventListener("scroll", updateMobileViewport);
        window.addEventListener("resize", updateMobileViewport);
      }
      panel.hidden = false;
      window.requestAnimationFrame(() => panel.classList.add("is-open"));
      greeting.hidden = true;
      if (!mobile) input.focus();
    } else {
      greeting.hidden = false;
      panel.classList.remove("is-open");
      const closingMobile = root.classList.contains("is-mobile-open");
      input.blur();
      visualViewport?.removeEventListener("resize", updateMobileViewport);
      visualViewport?.removeEventListener("scroll", updateMobileViewport);
      window.removeEventListener("resize", updateMobileViewport);
      if (savedPageOverflow !== null) {
        document.documentElement.style.overflow = savedPageOverflow.html;
        document.body.style.overflow = savedPageOverflow.body;
        savedPageOverflow = null;
      }
      window.setTimeout(() => {
        if (!panel.classList.contains("is-open")) panel.hidden = true;
      }, 240);
      if (closingMobile) {
        mobileCloseTimer = window.setTimeout(() => {
          root.classList.remove("is-mobile-open");
          root.style.removeProperty("--vc-chat-mobile-height");
          root.style.removeProperty("--vc-chat-mobile-top");
          mobileCloseTimer = null;
          launcher.focus();
        }, 240);
      } else {
        launcher.focus();
      }
    }
  };

  const appendMessage = (content, sender, replaceMessage = null, persist = true) => {
    const parts = typeof content === "string" ? [{ text: content }] : content;
    const message = document.createElement("div");
    message.className = `vc-chat-message is-${sender}`;
    const bubble = document.createElement("div");
    bubble.className = "vc-chat-bubble";
    for (const part of parts) {
      if (part.type === "break") {
        bubble.append(document.createElement("br"));
      } else if (part.type === "link") {
        const anchor = document.createElement("a");
        anchor.textContent = part.label;
        anchor.href = part.path ? siteLink(part.path) : part.href;
        if (part.path) anchor.dataset.internalPath = part.path;
        if (part.external) {
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
        bubble.append(anchor);
      } else {
        bubble.append(document.createTextNode(part.text));
      }
    }
    message.append(bubble);
    if (replaceMessage?.parentNode === feed) replaceMessage.replaceWith(message);
    else feed.appendChild(message);

    if (persist) {
      if (chatMessages.length === 0) {
        chatMessages.push({ role: "bot", parts: [{ type: "text", text: "Hi, how can I help you today?" }] });
      }
      const savedParts = parts.map((part) => {
        if (part.type === "break") return { type: "break" };
        if (part.type === "link") {
          if (part.path) return { type: "link", label: part.label, path: part.path };
          return { type: "link", label: part.label, href: part.href, external: Boolean(part.external) };
        }
        return { type: "text", text: part.text };
      });
      chatMessages.push({ role: sender, parts: savedParts });
      persistChatState();
    }

    feed.scrollTop = feed.scrollHeight;
    return message;
  };

  const restoreChatMessages = () => {
    if (!savedChatState || !chatMessages.length) return;
    feed.querySelectorAll(".vc-chat-message, .vc-chat-quick-replies").forEach((message) => message.remove());

    for (const savedMessage of chatMessages) {
      if (!savedMessage || !["user", "bot"].includes(savedMessage.role) || !Array.isArray(savedMessage.parts)) continue;
      const parts = savedMessage.parts.flatMap((part) => {
        if (part?.type === "text" && typeof part.text === "string") return [{ text: part.text }];
        if (part?.type === "break") return [{ type: "break" }];
        if (part?.type !== "link" || typeof part.label !== "string") return [];
        if (typeof part.path === "string" && /^(?!\/)(?!.*(?:^|\/)\.\.)(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+(?:#[A-Za-z0-9_-]+)?$/.test(part.path)) {
          return [{ type: "link", label: part.label, path: part.path, external: false }];
        }
        if (typeof part.href === "string" && /^(https?:\/\/|mailto:|tel:)/i.test(part.href)) {
          return [{ type: "link", label: part.label, href: part.href, external: /^https?:\/\//i.test(part.href) }];
        }
        return [];
      });
      appendMessage(parts, savedMessage.role, null, false);
    }
  };

  restoreChatMessages();

  const appendTypingIndicator = () => {
    const message = document.createElement("div");
    message.className = "vc-chat-message is-bot is-typing";
    const bubble = document.createElement("div");
    bubble.className = "vc-chat-bubble vc-chat-typing-bubble";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-label", "Visioncore AI is typing");
    bubble.innerHTML = '<span></span><span></span><span></span>';
    message.append(bubble);
    feed.appendChild(message);
    feed.scrollTop = feed.scrollHeight;
    return message;
  };

  const pendingReplyTimers = new Set();
  const showReplyAfterTyping = (replyPromise) => {
    const typingMessage = appendTypingIndicator();
    const timer = window.setTimeout(async () => {
      pendingReplyTimers.delete(timer);
      const reply = await replyPromise;
      if (typingMessage.isConnected) appendMessage(reply, "bot", typingMessage);
    }, 4000);
    pendingReplyTimers.add(timer);
  };

  const getReply = (query) => {
    const priorityReply = getPriorityReply(query);
    if (priorityReply) return priorityReply;

    const smallTalkReply = getSmallTalkReply(query);
    if (smallTalkReply) return smallTalkReply;
    const processReply = getProcessReply(query);
    if (processReply) return processReply;
    const educationReply = getEducationReply(query);
    if (educationReply) return educationReply;

    const matched = matchIntent(query);
    if (matched.score < 2) return null;

    switch (matched.id) {
      case "pricing":
        return [
          { text: "We don’t use fixed, one-size-fits-all prices. Each quotation is tailored to your project scope, features, and requirements. " },
          internalLink("Request a consultation and quote", "contact.html"),
          { text: ", or tell us what you need via " },
          externalLink("WhatsApp", "https://wa.me/263790551105"),
          { text: " or " },
          externalLink("email", "mailto:info@visioncoretechnologies.co.zw"),
          { text: "." }
        ];
      case "location":
        return [
          { text: "Visioncore Technologies is headquartered in Harare, Zimbabwe, and serves businesses across Zimbabwe, across Africa, and in international markets. For current business hours, please " },
          internalLink("contact our team", "contact.html"),
          { text: "." }
        ];
      case "socials":
        return [
          { text: "Follow Visioncore Technologies on " },
          externalLink("Facebook", "https://facebook.com/Visioncoretechnologies"),
          { text: ", " },
          externalLink("LinkedIn", "https://www.linkedin.com/company/visioncore-technologies"),
          { text: ", and " },
          externalLink("Instagram", "https://www.instagram.com/visioncore_technologies"),
          { text: "." }
        ];
      case "contact-socials":
        return getContactReply();
      case "contact":
        return getContactReply();
      case "contact-page":
        return [
          { text: "Our contact page has a project inquiry form for business challenges, digital projects, and technology requirements. You can also reach the team by " },
          externalLink("WhatsApp", "https://wa.me/263790551105"),
          { text: ", " },
          externalLink("phone at +263 79 055 1105", "tel:+263790551105"),
          { text: ", or " },
          externalLink("email", "mailto:info@visioncoretechnologies.co.zw"),
          { text: ". " },
          internalLink("Open the contact page", "contact.html")
        ];
      case "brand":
      case "web":
      case "software":
      case "cloud":
      case "growth":
      case "consulting": {
        const service = services.find((item) => item.id === matched.id);
        return [
          { text: `${service.summary} ` },
          internalLink("view service details", service.path),
          { text: ". For a project-specific recommendation or quote, " },
          internalLink("contact our team", "contact.html"),
          { text: "." }
        ];
      }
      case "services":
        return [
          { text: "Visioncore Technologies offers:" },
          ...services.flatMap((service) => [lineBreak, { text: "• " }, internalLink(service.title, service.path)]),
          lineBreak,
          { text: "Tell us about your goals and we can recommend a suitable approach." }
        ];
      case "about":
        return [
          { text: "Visioncore Technologies is a digital transformation and technology solutions provider focused on engineering practical systems for business growth. Its work combines strategic technology consulting, brand positioning, custom software engineering, cloud infrastructure, and digital growth systems. The company is headquartered in Harare and serves Zimbabwe, Africa, and international markets. Learn more " },
          internalLink("about Visioncore", "about.html"),
          { text: " or explore our " },
          internalLink("services", "services.html"),
          { text: "." }
        ];
      case "clientele":
        return [
          { text: "Visioncore works with people turning a raw idea into a venture, startups, growing businesses, and established organizations seeking practical digital transformation and technology execution. Learn more on our " },
          internalLink("clientele page", "clientele.html"),
          { text: "." }
        ];
      case "careers":
        return [
          { text: "Visioncore Technologies is not currently recruiting. You can still submit your CV and portfolio through the Careers page to join the talent network; submissions are reviewed as relevant project and team needs arise. " },
          internalLink("Submit your CV on the Careers page", "careers.html#talent-network"),
          { text: "." }
        ];
      case "home":
        return [
          { text: "Visioncore helps businesses engineer digital systems, build credible brands, digitize operations, and grow through technology. Visit the " },
          internalLink("home page", "index.html"),
          { text: " to explore the overview, story, mission, vision, and featured services." }
        ];
      case "greeting":
        return [{ text: "Hi! How are you? How can we assist you today?" }];
      case "identity":
        return getSmallTalkReply("who are you");
      case "wellbeing":
        return getSmallTalkReply("how are you");
      case "thanks":
        return getSmallTalkReply("thank you");
      case "farewell":
        return getSmallTalkReply("goodbye");
      case "website-faq":
        return [
          { text: "A well-built website can give your business a credible online presence and make it easier for people to understand and reach you. Visioncore creates web experiences and digital platforms shaped around your business goals. " },
          internalLink("Learn about Web Development & Digital Platforms", "services/web-development.html"),
          { text: "." }
        ];
      case "email-faq":
        return [
          { text: "Visioncore can help set up a custom business email using your domain, alongside domain, DNS, hosting, and SSL configuration. " },
          internalLink("Explore Cloud, Hosting & Infrastructure", "services/cloud-infrastructure.html"),
          { text: "." }
        ];
      case "seo-faq":
        return [
          { text: "SEO (search engine optimization) helps improve how easily people can find a business through search. Visioncore’s digital growth services include SEO, visibility reviews, and inquiry and lead-flow setup. " },
          internalLink("Explore SEO, Digital Marketing & Growth Systems", "services/seo-digital-marketing.html"),
          { text: "." }
        ];
      case "branding-faq":
        return [
          { text: "Branding brings together strategy, positioning, visual identity, and consistent business materials so customers can recognize and understand your business. Visioncore’s work includes logo design, guidelines, company profiles, stationery, and digital visuals. " },
          internalLink("Explore Creative Strategy & Brand Identity", "services/brand-identity.html"),
          { text: "." }
        ];
      case "software-faq":
        return [
          { text: "Custom software is designed around the way a business needs to work, rather than forcing every workflow into a generic tool. Visioncore provides custom software and mobile engineering for project-specific operational needs. " },
          internalLink("Explore Custom Software & Mobile Engineering", "services/custom-software.html"),
          { text: "." }
        ];
      default:
        return [
          { text: "I’m not sure about that specific question, and I don’t want to guess. We’d be happy to help directly: " },
          externalLink("WhatsApp", "https://wa.me/263790551105"),
          { text: ", " },
          externalLink("call 0790551105", "tel:+263790551105"),
          { text: ", or " },
          externalLink("email info@visioncoretechnologies.co.zw", "mailto:info@visioncoretechnologies.co.zw"),
          { text: "." }
        ];
    }
  };

  const personalizeReply = (reply) => {
    if (!userName) return reply;
    const firstText = reply.find((part) => part.type === undefined || part.type === "text");
    if (!firstText) return reply;
    return reply.map((part) => part === firstText
      ? { ...part, text: `${userName}, ${part.text}` }
      : part);
  };

  const sendMessage = (text) => {
    const message = text.trim();
    if (!message) return;
    appendMessage(message, "user");
    let replyPromise;
    if (awaitingFollowUpDetails) {
      awaitingFollowUpDetails = false;
      const hasContactDetails = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(message) ||
        /(?:\+?263|0)(?:[\s().-]*\d){7,}/.test(message) ||
        Boolean(extractUserName(message)) ||
        (/^[a-z]+(?:\s+[a-z]+){0,2}$/i.test(message) && !/^(yes|no|ok|okay|sure|thanks|thank you|thx|ty)$/i.test(message));
      if (hasContactDetails) {
        replyPromise = Promise.resolve([{ text: "Thank you!" }]);
      }
    }
    if (!replyPromise) {
      const introducedName = extractUserName(message);
      if (introducedName) userName = introducedName;
      const reply = introducedName
        ? [{ text: `Hi ${userName}! How can we assist you today?` }]
        : getReply(message);
      replyPromise = Promise.resolve(reply).then(async (knownReply) => {
        if (knownReply) return personalizeReply(knownReply);
        const siteReply = await findSiteContentReply(message);
        return siteReply
          ? personalizeReply(siteReply)
          : [{ text: "I'm sorry, I can't help you with that." }];
      });
    }
    persistChatState();
    showReplyAfterTyping(replyPromise);
    input.value = "";
    input.focus();
  };

  launcher.addEventListener("click", () => setOpen(true));
  greeting.querySelector(".vc-chat-greeting-open").addEventListener("click", () => setOpen(true));
  greeting.querySelector('[aria-label="Dismiss greeting"]').addEventListener("click", () => {
    greeting.hidden = true;
  });
  closeButton.addEventListener("click", () => {
    if (!followUpPromptShown) {
      followUpPromptShown = true;
      awaitingFollowUpDetails = true;
      appendMessage([{ text: "Before you go, would you like to share your name, email, or phone/WhatsApp for future follow-ups or updates?" }], "bot");
    }
    setOpen(false);
  });
  root.querySelector(".vc-chat-quick-replies").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) sendMessage(button.textContent);
  });
  composer.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
  input.addEventListener("focus", () => {
    if (!mobileViewportQuery.matches || !root.classList.contains("is-mobile-open")) return;
    updateMobileViewport();
    window.requestAnimationFrame(() => {
      feed.scrollTop = feed.scrollHeight;
    });
  });
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    syncThemeControls();
    persistChatState();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });
})();
