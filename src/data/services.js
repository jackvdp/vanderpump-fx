// Every service on the site. The menu, the services page, each detail page and
// the footer are all built from this file, so edit copy here.
//
// tone: which colour block the group uses (pink, blue, blush, mist)
// art:  which animated illustration the group uses

export const groups = [
  {
    id: "exchange",
    name: "Currency exchange",
    verb: "Exchange",
    tone: "pink",
    art: "rate",
    title: "Decide when your rate happens",
    summary:
      "Trade at today’s rate, fix one for later, or name the rate you want and let us watch for it.",
  },
  {
    id: "payments",
    name: "Payments",
    verb: "Move",
    tone: "blue",
    art: "payments",
    title: "Pay anyone, almost anywhere",
    summary:
      "Send one payment or ten thousand, at home or overseas, and see where each one has got to.",
  },
  {
    id: "accounts",
    name: "Accounts",
    verb: "Hold",
    tone: "blush",
    art: "accounts",
    title: "Hold every currency in one place",
    summary:
      "Collect, hold and pay out in more than 35 currencies from accounts in your own name.",
  },
  {
    id: "cards",
    name: "Cards and spending",
    verb: "Spend",
    tone: "mist",
    art: "cards",
    title: "Give your team cards, keep the control",
    summary:
      "Issue cards to your team, set a limit on each one and watch spending as it happens.",
  },
  {
    id: "embedded",
    name: "Embedded finance",
    verb: "Build",
    tone: "blue",
    art: "embedded",
    title: "Put payments inside your own product",
    summary:
      "Offer accounts, cards and payments under your brand, by API or ready-made.",
  },
];

export const services = [
  // Currency exchange
  {
    slug: "fx-risk-management",
    group: "exchange",
    name: "FX risk management",
    title: "Know what your currency will cost before you need it",
    lead: "Rates move while invoices wait. We look at what you owe, what you’re owed and when, then agree a plan that protects your margin.",
    mode: "window",
    points: [
      ["A plan built on your cash flow", "Your trader maps your currency exposure by amount and date, so cover matches real invoices."],
      ["The right mix of tools", "Spot for what’s due now, forwards for what’s certain, orders and options for what isn’t."],
      ["Market context when it counts", "We tell you what’s moving your currencies and what’s in the calendar, before you decide."],
      ["Reviewed as you grow", "Your plan changes when your order book does. We check in regularly."],
    ],
    suits: ["Importers and exporters", "Businesses pricing in one currency and paying in another", "Finance teams setting an annual budget rate"],
    note: "Hedging gives you certainty. It can also mean missing out if the market later moves in your favour.",
  },
  {
    slug: "spot-trades",
    group: "exchange",
    name: "Spot trades",
    title: "Exchange at today’s rate",
    lead: "Need currency now? Book the live rate online or call your trader, then send your funds and we’ll pay out.",
    mode: "spot",
    points: [
      ["Book online or by phone", "Trade on the platform in a few clicks, or speak to someone who knows your account."],
      ["See the rate first", "You agree the rate before you commit, so you know exactly what will arrive."],
      ["Paid straight out", "Send the currency on to a supplier, or hold it in your account until you need it."],
    ],
    suits: ["One-off invoices", "Property purchases overseas", "Topping up a currency balance"],
  },
  {
    slug: "forward-contracts",
    group: "exchange",
    name: "Forward contracts",
    title: "Fix today’s rate for up to a year",
    lead: "Agree a rate now and settle later. Choose one fixed date, or draw the currency down over a window as bills arrive.",
    mode: "fixed",
    points: [
      ["Fixed forward", "One amount, one rate, one date. Ideal when you know exactly when payment is due."],
      ["Window forward", "Book a bulk amount at today’s rate and use it in stages, whenever you need to send or receive."],
      ["No deposit", "We offer 0% deposits on forwards, so your cash stays in the business."],
    ],
    suits: ["Confirmed purchase orders", "Overseas payroll and rent", "Staged property payments"],
    note: "A forward is a commitment. You’ll exchange at the agreed rate even if the market moves in your favour before then. Forwards are available for payments for goods and services.",
  },
  {
    slug: "market-orders",
    group: "exchange",
    name: "Market orders",
    title: "Name your rate and we’ll watch for it",
    lead: "Set the rate you’re aiming for and get on with your day. We’ll act, or call you, when the market reaches it.",
    mode: "order",
    points: [
      ["Limit orders", "Set a target above today’s rate. If the market gets there, your trade goes through."],
      ["Stop losses", "Set the lowest rate you’ll accept, so a sudden drop doesn’t go further than you can afford."],
      ["Use both together", "Aim for the better rate with a floor underneath it."],
    ],
    suits: ["Payments without a hard deadline", "Volatile currency pairs", "Anyone who can’t watch the market all day"],
    note: "An order only completes if the market reaches your rate. In fast markets the final rate can differ from the one you set.",
  },
  {
    slug: "currency-options",
    group: "exchange",
    name: "Currency options",
    title: "Protect a rate and keep the upside",
    lead: "An option gives you the right to exchange at an agreed rate, without the obligation. If the market does better, you can use that instead.",
    mode: "option",
    points: [
      ["Vanilla options", "The right to buy or sell at a set rate within a set period."],
      ["Bespoke structures", "Built around your amounts, dates and appetite for risk."],
      ["Explained in plain English", "We’ll walk through the best case, the worst case and the cost of each."],
    ],
    suits: ["Tenders and bids you haven’t won yet", "Uncertain amounts or dates", "Experienced finance teams"],
    note: "Options are more complex than spot trades or forwards, may involve a premium and aren’t suitable for everyone. Availability depends on eligibility.",
  },

  // Payments
  {
    slug: "international-payments",
    group: "payments",
    name: "International payments",
    title: "Pay suppliers and people overseas",
    lead: "Send money abroad over SWIFT and SEPA with competitive exchange rates and a real person to call.",
    points: [
      ["Same-day on many routes", "Fast settlement in major currencies when you book before the cut-off."],
      ["Exchange and pay together", "Convert and send in one step, or pay from a balance you already hold."],
      ["Saved recipients", "Set a supplier up once and pay them again in seconds."],
      ["Free payments", "We don’t charge you a fee to send."],
    ],
    suits: ["Paying overseas suppliers", "International payroll", "Private clients moving money abroad"],
  },
  {
    slug: "domestic-payments",
    group: "payments",
    name: "Domestic payments",
    title: "UK payments that arrive in moments",
    lead: "Send pounds through Faster Payments at any hour, now or on a date you choose.",
    points: [
      ["Around the clock", "Payments go out on evenings, weekends and bank holidays."],
      ["Schedule ahead", "Set a future date and let it take care of itself."],
      ["Instant confirmation", "Know when a payment has landed without chasing."],
    ],
    suits: ["Supplier runs", "Client refunds and payouts", "Payroll"],
  },
  {
    slug: "mass-payments",
    group: "payments",
    name: "Mass payments",
    title: "Send up to 10,000 payments at once",
    lead: "Upload one file, check it and approve it. Everyone gets paid in a single batch.",
    points: [
      ["CSV upload or API", "Use a spreadsheet, or connect your own system and skip the file."],
      ["One approval", "Review the whole batch and release it in one go."],
      ["Pounds and euros", "Run batches in GBP and EUR."],
    ],
    suits: ["Payroll and contractor runs", "Marketplaces paying sellers", "Affiliate and commission payouts"],
  },
  {
    slug: "usdc-off-ramp",
    group: "payments",
    name: "USDC off-ramp",
    title: "Accept USDC, receive dollars",
    lead: "Let business customers pay in USDC while you receive US dollars in your account.",
    points: [
      ["Settles as dollars", "USDC is converted on arrival, so you don’t need to hold it."],
      ["Simple to pay", "Each payer gets a QR code to send to."],
      ["Screened for you", "Compliance checks run on incoming payments."],
    ],
    suits: ["Trading platforms", "Digital asset firms", "Businesses with customers who prefer to pay in stablecoins"],
    note: "For business clients only. Cryptoassets are high risk and largely unregulated in the UK. Eligibility checks apply.",
  },

  // Accounts
  {
    slug: "multi-currency-accounts",
    group: "accounts",
    name: "Multi-currency accounts",
    title: "35+ currencies, one account",
    lead: "Get paid like a local, hold what you receive and convert when the rate suits you.",
    points: [
      ["In your own name", "Customers and suppliers see your business name on the account."],
      ["Your own IBANs", "Collect in multiple currencies with a single set of details."],
      ["Convert on your terms", "Keep euros as euros until you need pounds."],
      ["Separate what matters", "Split balances by project, entity or department."],
    ],
    suits: ["Online sellers", "Groups with overseas entities", "Agencies billing in several currencies"],
  },
  {
    slug: "business-current-account",
    group: "accounts",
    name: "Business current account",
    title: "Everyday business money, simplified",
    lead: "Pay, get paid and see your cash position in real time, with your cards and currency in the same place.",
    points: [
      ["Unlimited users", "Add your whole team and choose what each person can see and do."],
      ["Live transactions", "Balances update as money moves, so month end holds fewer surprises."],
      ["Cards included in the view", "Card spend and bank payments sit side by side."],
    ],
    suits: ["Growing companies", "Multi-site businesses", "Finance teams replacing several logins with one"],
    note: "This is a payment account, not a bank account. Your money is safeguarded, but it isn’t covered by the Financial Services Compensation Scheme.",
  },

  // Cards and spending
  {
    slug: "expense-cards",
    group: "cards",
    name: "Expense cards",
    title: "Company cards without the reimbursements",
    lead: "Prepaid, debit and virtual cards for your team, funded and limited exactly as you choose.",
    points: [
      ["Prepaid cards", "Load a set amount for a trip, a project or a person."],
      ["Debit cards", "For suppliers and platforms that don’t take prepaid."],
      ["Virtual cards", "Create one instantly for a subscription, or add it to Apple Pay or Google Pay."],
      ["Freeze in a tap", "Pause a card, change its limit or block a merchant type at any time."],
    ],
    suits: ["Teams that travel", "Ad and software spend", "Field staff, fleets and fuel"],
  },
  {
    slug: "spend-management",
    group: "cards",
    name: "Spend management",
    title: "See every pound as it’s spent",
    lead: "Budgets, approvals and receipts in one place, so nobody is hunting for paperwork at month end.",
    points: [
      ["Budgets by team", "Give each department or project its own balance."],
      ["Tiered approvals", "Requests go to the right person before money leaves."],
      ["Receipts on the spot", "Staff snap a receipt when they pay and it attaches to the transaction."],
      ["Policy built in", "Merchant blocks, cash limits and spending caps apply automatically."],
    ],
    suits: ["Finance teams tired of expense forms", "Schools and charities", "Businesses with remote staff"],
  },
  {
    slug: "integrations",
    group: "cards",
    name: "Accounting integrations",
    title: "Send your transactions straight to your books",
    lead: "Connect Xero or SAP Concur and let your card and payment data arrive on its own.",
    points: [
      ["Xero", "Statements sync every day, ready to reconcile."],
      ["SAP Concur Expense", "Card transactions appear against the right expense claims."],
      ["Fewer errors", "No re-keying, so no typos to track down later."],
    ],
    suits: ["Accountants and bookkeepers", "Businesses with high card volumes"],
  },

  // Embedded finance
  {
    slug: "embedded-accounts",
    group: "embedded",
    name: "Embedded accounts and wallets",
    title: "Give your customers accounts of their own",
    lead: "Open named, multi-currency accounts for your customers from inside your product.",
    points: [
      ["Accounts on demand", "Create virtual IBANs as customers sign up."],
      ["Local collection", "Let customers pay in using details they recognise."],
      ["Checks handled", "Identity and business checks run in the background."],
    ],
    suits: ["Neobanks and fintechs", "Marketplaces", "Trading platforms"],
  },
  {
    slug: "embedded-payments",
    group: "embedded",
    name: "Embedded payments",
    title: "Build global payouts into your platform",
    lead: "One connection to domestic, international and bulk payments, with currency exchange built in.",
    points: [
      ["Every route in one place", "Faster Payments, SEPA and SWIFT through a single integration."],
      ["FX at the point of payment", "Convert automatically as money moves."],
      ["Made for volume", "Automate payouts instead of approving them one by one."],
    ],
    suits: ["Payroll platforms", "Travel marketplaces", "Software companies adding payments"],
  },
  {
    slug: "card-issuing",
    group: "embedded",
    name: "Card issuing",
    title: "Launch a card with your name on it",
    lead: "Virtual and physical cards for your customers, in your branding, with the programme run for you.",
    points: [
      ["Your design", "Your logo and colours on the card and in the app."],
      ["Real-time control", "Approve, decline and limit spending as it happens."],
      ["Digital wallets", "Ready for Apple Pay and Google Pay."],
    ],
    suits: ["Fintechs", "Loyalty and rewards programmes", "Expense platforms"],
  },
  {
    slug: "api",
    group: "embedded",
    name: "API",
    title: "Connect your systems to ours",
    lead: "Accounts, payments, cards and currency exchange through one documented API.",
    points: [
      ["Full documentation", "Guides and references your developers can start with today."],
      ["Help from people", "An implementation team supports you from first call to launch."],
      ["Use what you need", "Start with payments and add accounts or cards later."],
    ],
    suits: ["Product and engineering teams", "Businesses automating finance operations"],
  },
  {
    slug: "white-label",
    group: "embedded",
    name: "White label",
    title: "Your brand on a finished platform",
    lead: "Offer accounts, cards and payments under your own name without building the technology.",
    points: [
      ["Launch in weeks", "The platform already exists. You add the brand."],
      ["No development needed", "Go live without an engineering team."],
      ["Move to API later", "Start ready-made and build deeper when it makes sense."],
    ],
    suits: ["Brokers and introducers", "Membership organisations", "Businesses testing a new revenue line"],
  },
];

export const servicesIn = (id) => services.filter((s) => s.group === id);
export const groupOf = (service) => groups.find((g) => g.id === service.group);
