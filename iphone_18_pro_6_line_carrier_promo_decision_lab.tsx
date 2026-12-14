import React, { useState, useMemo } from 'react';
import {
  Check,
  AlertTriangle,
  ShieldAlert,
  Smartphone,
  Sliders,
  TrendingDown,
  Clock,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Pin,
  Info,
  Sparkles,
  ArrowRightLeft,
  CheckCircle2,
  Lock,
  Unlock,
  CreditCard,
  Building2,
  Users,
  RotateCcw,
  Layers,
  Award,
  Zap,
  Calendar
} from 'lucide-react';

// ============================================================================
// CONSTANTS & DATASET (DEC 2026 PRICING & PROMOS)
// ============================================================================

const PHONE_RETAIL = 1199.99; // iPhone 18 Pro 256GB (base storage; no 128GB model)

const CARRIER_STYLES = {
  'AT&T': {
    hex: '#00A8E0',
    bg: 'bg-[#00A8E0]/10',
    text: 'text-[#0077A3]',
    border: 'border-[#00A8E0]/30',
    badge: 'bg-[#00A8E0] text-white'
  },
  'T-Mobile': {
    hex: '#E20074',
    bg: 'bg-[#E20074]/10',
    text: 'text-[#B8005E]',
    border: 'border-[#E20074]/30',
    badge: 'bg-[#E20074] text-white'
  },
  Verizon: {
    hex: '#CD040B',
    bg: 'bg-[#CD040B]/10',
    text: 'text-[#A80309]',
    border: 'border-[#CD040B]/30',
    badge: 'bg-[#CD040B] text-white'
  }
};

const PLANS = [
  {
    id: 'att-biz-std',
    name: 'AT&T Business — Standard 3.0',
    shortName: 'AT&T Biz Standard 3.0',
    subtitle: 'No Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Business',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required for new business lines',
    basePerLine: 30,
    promoPerLine: 1199.99,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (waived for business accounts)',
    surchargePerLine: 5.19,
    surchargeNote: 'Admin up to $3.49 + Reg up to $1.50 + Prop Tax ~$0.20',
    lockInMonths: 36,
    lockInNote: '36 mos (24/30-mo CRU EIP may be available via biz agreement)',
    dataHotspot: '5GB priority data (may slow when busy), 5GB hotspot',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: '5GB Priority Data Cap — heavy users should step up to Advanced 3.0',
    isTrap: false,
    highlight: null,
    pros: [
      'Lowest base plan ($30/line) with $0/mo iPhone 18 Pro',
      'Keep & sell all 6 current paid-off phones',
      '$0 business activation fees'
    ],
    cons: [
      'Only 5GB priority data before deprioritization',
      '36-month lock-in; phone locked until paid off'
    ]
  },
  {
    id: 'att-biz-adv',
    name: 'AT&T Business — Advanced 3.0',
    shortName: 'AT&T Biz Advanced 3.0',
    subtitle: 'No Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Business',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required for new business lines',
    basePerLine: 40,
    promoPerLine: 1199.99,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (waived for business accounts)',
    surchargePerLine: 5.19,
    surchargeNote: 'Admin + Regulatory + Property Tax (~$5.19/line)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority data, 100GB hotspot, HD video',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: 'Sweet Spot for Switchers — Keep all 6 phones + unlimited priority data',
    pros: [
      'Full $1,199.99 off per phone with NO trade-in required',
      'Unlimited priority data + 100GB hotspot per line',
      '$0 business activation fees & no 4-line promo cap'
    ],
    cons: [
      '36-month bill credit commitment',
      'Phones remain SIM-locked to AT&T until paid off'
    ]
  },
  {
    id: 'att-biz-prem',
    name: 'AT&T Business — Premium 3.0',
    shortName: 'AT&T Biz Premium 3.0',
    subtitle: 'Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Business',
    tradeInRequired: true,
    tradeInNote: 'iPhone 15 Pro Max+ any condition, or $230+ TiV (all 6 qualify)',
    basePerLine: 50,
    promoPerLine: 1200,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (waived for business accounts)',
    surchargePerLine: 5.19,
    surchargeNote: 'Admin + Regulatory + Property Tax (~$5.19/line)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority + AT&T Turbo, 300GB hotspot, 4K UHD, 7 days/mo Intl Day Pass',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Includes AT&T Turbo, 300GB hotspot & 7 days/mo Intl Day Pass',
      '$0 business activation fees'
    ],
    cons: [
      'Requires trading in all 6 phones (forfeits $3,370+ resale value)',
      '$10/line/mo more than Advanced 3.0 which needs no trade-in'
    ]
  },
  {
    id: 'att-con-extra',
    name: 'AT&T Consumer — Extra 2.0',
    shortName: 'AT&T Con Extra 2.0',
    subtitle: 'No Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Consumer',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required for new consumer lines',
    basePerLine: 40,
    promoPerLine: 1199.99,
    promoLineCap: null,
    hasAttOnlineCredit: true,
    activationPerLine: 35,
    activationNote: '$35/line ($210 total; waivable via AARP/Signature)',
    surchargePerLine: 4.99,
    surchargeNote: 'Admin & Regulatory Cost Recovery Fee (raised Aug 2026)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: '100GB priority data, 50GB hotspot',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      '$1,199.99 off per phone with NO trade-in required',
      'Eligible for $200/line ($5.56/mo x 36) online switcher credit',
      '100GB priority data + 50GB hotspot'
    ],
    cons: [
      '$35/line activation fee unless waived via AARP/Signature',
      '36-month lock-in & SIM-locked until paid off'
    ]
  },
  {
    id: 'att-con-prem-notrade',
    name: 'AT&T Consumer — Premium 2.0',
    shortName: 'AT&T Con Prem 2.0 (No Trade)',
    subtitle: 'No Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Consumer',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required for new consumer lines',
    basePerLine: 50,
    hasAttSignature: true,
    promoPerLine: 1199.99,
    promoLineCap: null,
    hasAttOnlineCredit: true,
    activationPerLine: 35,
    activationNote: '$35/line (waivable via Signature/AARP)',
    surchargePerLine: 4.99,
    surchargeNote: 'Admin & Regulatory Cost Recovery Fee ($4.99/line)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority data, 100GB hotspot, 20 Latin America countries',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Drops to $40/line if 20% Signature/Employee discount applies',
      'Keep all 6 current phones + $200/line online credit',
      'Unlimited priority data + 100GB hotspot'
    ],
    cons: [
      'Without Signature discount, costs $10/line more than Extra 2.0',
      '36-month lock-in & SIM-locked until paid off'
    ]
  },
  {
    id: 'att-con-prem-trade',
    name: 'AT&T Consumer — Premium 2.0',
    shortName: 'AT&T Con Prem 2.0 (Trade-In)',
    subtitle: 'Trade-In Switcher',
    carrier: 'AT&T',
    type: 'Consumer',
    tradeInRequired: true,
    tradeInNote: 'iPhone 14+ any condition required',
    basePerLine: 50,
    hasAttSignature: true,
    promoPerLine: 1200,
    promoLineCap: null,
    hasAttOnlineCredit: true,
    activationPerLine: 35,
    activationNote: '$35/line (waivable via Signature/AARP)',
    surchargePerLine: 4.99,
    surchargeNote: 'Admin & Regulatory Cost Recovery Fee ($4.99/line)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority data, 100GB hotspot',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Unlimited priority data + $200/line online credit',
      'Eligible for 20% Signature discount'
    ],
    cons: [
      'Unnecessarily gives up 6 phones when AT&T offers a No-Trade switcher deal'
    ]
  },
  {
    id: 'tmo-biz-ult',
    name: 'T-Mobile Business — Stay on Ultimate',
    shortName: 'T-Mobile Biz Ultimate (R902)',
    subtitle: 'Existing Customer Promo R902',
    carrier: 'T-Mobile',
    type: 'Business',
    tradeInRequired: true,
    tradeInNote: 'iPhone 13+ any condition (ID260716 / R902)',
    isTmoUlt: true,
    promoPerLine: 1200,
    promoLineCap: null,
    activationPerLine: 35,
    activationNote: '$35/line DCC (often waived online via eSIM or by rep)',
    surchargePerLine: 5.49,
    surchargeNote: '$0 if grandfathered Tax-Inclusive, else $5.49/line recovery fee',
    lockInMonths: 24,
    lockInNote: '24 months (SHORTEST LOCK-IN!)',
    dataHotspot: 'Unlimited priority data, 200GB hotspot, Intl roaming',
    unlockPolicy: 'Locked until paid off (24 mos)',
    trapFlag: null,
    isTrap: false,
    highlight: 'Shortest Lock-In (24 mos) + Zero Porting Hassle',
    pros: [
      '24-month credits — free to upgrade a full year earlier than AT&T/Verizon',
      'Zero porting hassle; keep grandfathered tax-inclusive pricing if eligible',
      'No 4-line promo cap on business accounts'
    ],
    cons: [
      'Requires trading in 6 phones (trading in the 17 Pro leaves value on the table)',
      'Must verify R902 eligibility on your exact Ultimate SOC with Keith'
    ]
  },
  {
    id: 'tmo-biz-super',
    name: 'T-Mobile Business — SuperMobile',
    shortName: 'T-Mobile Biz SuperMobile',
    subtitle: 'Upgrade w/ Trade-In',
    carrier: 'T-Mobile',
    type: 'Business',
    tradeInRequired: true,
    tradeInNote: 'Any condition eligible trade-in required',
    isTmoSuper: true,
    promoPerLine: 1200,
    promoLineCap: null,
    activationPerLine: 35,
    activationNote: '$35/line DCC (waived online via eSIM)',
    surchargePerLine: 5.49,
    surchargeNote: '$5.49/line recovery fee (loses legacy tax-inclusive perk!)',
    lockInMonths: 24,
    lockInNote: '24 months (up to 36 mos on some offers)',
    dataHotspot: 'Unlimited priority data, 200GB+ hotspot, Satellite/Intl perks',
    unlockPolicy: 'Locked until paid off (24 mos)',
    trapFlag: 'Migrating from legacy Ultimate permanently forfeits tax-inclusive pricing',
    isTrap: false,
    highlight: null,
    pros: [
      '24-month promo term with $1,200 off per line',
      'Strong $250/mo rate if 3rd-line-free applies'
    ],
    cons: [
      'Costs $300/mo without 3rd-line-free',
      'Adds $5.49/line recovery fees even if you previously had tax-inclusive'
    ]
  },
  {
    id: 'tmo-biz-core',
    name: 'T-Mobile Business — CoreMobile',
    shortName: 'T-Mobile Biz CoreMobile (BYOD)',
    subtitle: 'No Promo, Buy Direct Unlocked',
    carrier: 'T-Mobile',
    type: 'Business',
    tradeInRequired: false,
    tradeInNote: 'No trade-in to carrier — buy unlocked & sell/trade direct',
    isTmoCore: true,
    promoPerLine: 0,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (BYOD)',
    surchargePerLine: 5.49,
    surchargeNote: '$5.49/line recovery fee',
    lockInMonths: 0,
    lockInNote: '0 months (No Contract / Unlocked Day 1)',
    dataHotspot: 'Unlimited data (50GB priority), 5GB hotspot',
    unlockPolicy: 'Unlocked Day 1',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Zero contract, zero lock-in, unlocked Day 1 for travel eSIMs',
      'Ultra-low $125–$150/mo plan rate'
    ],
    cons: [
      'Requires paying full $7,200 retail for 6 phones upfront/financed',
      'Only 5GB hotspot per line'
    ]
  },
  {
    id: 'tmo-con-tmix',
    name: 'T-Mobile Consumer — T-Mix Loaded',
    shortName: 'T-Mobile Con T-Mix (TRAP)',
    subtitle: 'Migrate from Biz — TRAP',
    carrier: 'T-Mobile',
    type: 'Consumer',
    tradeInRequired: true,
    tradeInNote: 'Trade-in + 3 Picks (or 5 Picks w/o trade) — CAPPED AT 4 PHONES',
    basePerLine: 53.3333,
    promoPerLine: 1200,
    promoLineCap: 4,
    activationPerLine: 35,
    activationNote: '$35/line',
    surchargePerLine: 5.49,
    surchargeNote: '$5.49/line recovery fee',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority, Picks perks',
    unlockPolicy: 'Locked until paid off (36 mos)',
    trapFlag: 'AVOID — 4-line promo cap + COR loses new-customer status',
    isTrap: true,
    highlight: null,
    pros: ['Includes consumer Picks perks'],
    cons: [
      'Moving T-Mobile Biz → Consumer is a Change of Responsibility (NOT a new switch)',
      'Hard 4-phone promo cap: lines 5 & 6 pay full $1,199.99 retail!',
      'Higher monthly plan cost ($320/mo) and 36-month lock-in'
    ]
  },
  {
    id: 'vzw-biz-trade',
    name: 'Verizon Business — My Biz + $20 Add-On',
    shortName: 'Verizon Biz (Trade-In)',
    subtitle: 'Switch w/ Trade-In',
    carrier: 'Verizon',
    type: 'Business',
    tradeInRequired: true,
    tradeInNote: 'Select phones, up to 10/order (all 6 qualify)',
    basePerLine: 45,
    promoPerLine: 1200,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (business port-in waiver; standard $35/line)',
    surchargePerLine: 7.93,
    surchargeNote: 'Includes ~$2.98 Economic Adjustment Charge + Admin/Reg',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority data + chosen $20 business add-on',
    unlockPolicy: 'Auto-unlocks after 60 days (BEST unlock policy)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Phones auto-unlock after 60 days (best for international eSIMs)',
      'Up to 10 trade-ins per order; $1,200 off per line'
    ],
    cons: [
      'Highest monthly carrier surcharges (~$7.93/line)',
      'Requires $20/line mandatory add-on + 36-month lock-in'
    ]
  },
  {
    id: 'vzw-biz-notrade',
    name: 'Verizon Business — My Biz + $20 Add-On',
    shortName: 'Verizon Biz (No Trade-In)',
    subtitle: 'Switch, NO Trade-In',
    carrier: 'Verizon',
    type: 'Business',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required — keep all 6 old phones',
    basePerLine: 45,
    promoPerLine: 659.99,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (business port-in waiver)',
    surchargePerLine: 7.93,
    surchargeNote: 'Includes ~$2.98 Economic Adjustment Charge + Admin/Reg',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited priority data + $20 business add-on',
    unlockPolicy: 'Auto-unlocks after 60 days',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'Keep all 6 old phones + still get $659.99 off per new phone ($15/mo)',
      'Auto-unlocks after 60 days'
    ],
    cons: [
      'AT&T Business gives $1,199.99 off with no trade-in (vs. Verizon $659.99)',
      'High monthly carrier surcharges (~$7.93/line)'
    ]
  },
  {
    id: 'vzw-con-base',
    name: 'Verizon Consumer — Base Simplicity',
    shortName: 'Verizon Con Base (BYOD)',
    subtitle: 'No Promo, Buy Direct',
    carrier: 'Verizon',
    type: 'Consumer',
    tradeInRequired: false,
    tradeInNote: 'No trade-in — buy phones direct & keep/sell current phones',
    basePerLine: 30,
    promoPerLine: 0,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (waived via free Verizon Loyalty)',
    surchargePerLine: 4.95,
    surchargeNote: 'Combined consumer admin/regulatory surcharges ($4.95/line)',
    lockInMonths: 0,
    lockInNote: '0 months (No promo lock-in)',
    dataHotspot: 'Base unlimited consumer data',
    unlockPolicy: 'Unlocked Day 1 (Apple) or 60 days (Verizon)',
    trapFlag: null,
    isTrap: false,
    highlight: null,
    pros: [
      'No 36-month lock-in; $30/line switcher base rate',
      'Beats Verizon Simplicity Pro by over $2,100!'
    ],
    cons: [
      '$0 carrier phone promo (pay full $7,200 retail)'
    ]
  },
  {
    id: 'vzw-con-pro',
    name: 'Verizon Consumer — Simplicity Pro',
    shortName: 'Verizon Simplicity Pro (TRAP)',
    subtitle: 'No Trade-In — TRAP',
    carrier: 'Verizon',
    type: 'Consumer',
    tradeInRequired: false,
    tradeInNote: 'No trade-in required, but $50/line Pro fee exceeds phone value',
    isVzwPro: true,
    promoPerLine: 1200,
    promoLineCap: null,
    activationPerLine: 0,
    activationNote: '$0 (Loyalty waiver)',
    surchargePerLine: 4.95,
    surchargeNote: 'Combined consumer surcharges ($4.95/line)',
    lockInMonths: 36,
    lockInNote: '36 months',
    dataHotspot: 'Unlimited + annual phone upgrade option',
    unlockPolicy: 'Auto-unlocks after 60 days',
    trapFlag: 'AVOID — Pays $2,160 MORE than buying the phones outright',
    isTrap: true,
    highlight: null,
    pros: ['Includes annual phone upgrade option'],
    cons: [
      'Simplicity Pro fee ($50/line minus $40 credit) costs $9,360 over 36 mos for $7,200 of phones!',
      'Buying phones outright on Base Simplicity saves $2,160 with zero lock-in'
    ]
  }
];

const INITIAL_FLEET = [
  { id: 1, label: 'Line 1', model: 'iPhone 16 Pro (128GB)', appleValue: 510, value: 510, action: 'keep-sell' },
  { id: 2, label: 'Line 2', model: 'iPhone 16 Pro (128GB)', appleValue: 510, value: 510, action: 'keep-sell' },
  { id: 3, label: 'Line 3', model: 'iPhone 16 Pro (128GB)', appleValue: 510, value: 510, action: 'keep-sell' },
  { id: 4, label: 'Line 4', model: 'iPhone 16 Pro (128GB)', appleValue: 510, value: 510, action: 'keep-sell' },
  { id: 5, label: 'Line 5', model: 'iPhone 16 Pro Max (256GB)', appleValue: 590, value: 590, action: 'keep-sell' },
  { id: 6, label: 'Line 6', model: 'iPhone 17 Pro', appleValue: 740, value: 740, action: 'keep-sell', isHighlight: true }
];

const TRAPS_DATA = [
  {
    id: 'unlock',
    title: 'Carrier Phone Unlock Policies (Travel eSIM Impact)',
    severity: 'High Impact',
    category: 'Logistics / Travel',
    summary:
      'Verizon auto-unlocks phones after just 60 days—even while financed. AT&T and T-Mobile keep phones SIM-locked until the entire 24- or 36-month balance is paid off.',
    detail:
      'If anyone on your 6-line team travels internationally and uses cheap local eSIMs (Airalo, Holafly, etc.), AT&T and T-Mobile locked phones will block third-party eSIMs for 2–3 years unless you pay for carrier roaming passes.'
  },
  {
    id: 'autopay',
    title: 'AutoPay Payment Method Trap (Up to $2,160 Extra)',
    severity: 'Financial Catch',
    category: 'Billing',
    summary:
      'Paying with a Credit Card wipes out AutoPay discounts: AT&T charges +$10/line/mo (+$2,160 over 36 mos for 6 lines) and +$5/line/mo on Debit. Verizon charges +$10/line/mo on Credit; T-Mobile +$5/line/mo.',
    detail:
      'To get the advertised rates in this dashboard, you must link a Checking/Bank Account (ACH). Using a business credit card for points usually costs far more in lost AutoPay discounts than the 2%–3% rewards earned.'
  },
  {
    id: 'forfeiture',
    title: 'Early Payoff & Bill Credit Forfeiture',
    severity: 'High Impact',
    category: 'Contract Lock-In',
    summary:
      'Paying off a financed phone early or canceling a line immediately terminates all remaining monthly promotional bill credits on AT&T, Verizon, and T-Mobile.',
    detail:
      'On a 36-month promo, leaving at Month 24 forces you to pay the remaining 12 months of full retail balance ($400/phone = $2,400 for 6 lines) out of pocket.'
  },
  {
    id: 'delay',
    title: '1–3 Bill Cycle Credit Delay (Cash Float)',
    severity: 'Logistics / Timing',
    category: 'Billing',
    summary:
      'AT&T and Verizon often take 1 to 3 billing cycles before monthly device credits kick in. Expect your first 1–2 bills to be ~$200/mo higher until catch-up credits post.',
    detail:
      'Plan your business cash flow accordingly—the credits are retroactive, so you do not lose money, but your initial invoices will look alarming until the promo attaches.'
  },
  {
    id: 'cycle',
    title: '24-Month vs. 36-Month Upgrade Cycle Penalty',
    severity: 'Financial Catch',
    category: 'Long-Term Value',
    summary:
      'T-Mobile Business R902 finishes in 24 months. AT&T and Verizon lock you in for 36 months—delaying your next $7,200 fleet upgrade by a full year.',
    detail:
      'Over a 6-year span, a 24-month upgrade cycle lets you capture 3 full promo cycles ($21,600 in device value) vs. only 2 cycles ($14,400) on a 36-month carrier.'
  },
  {
    id: 'cor',
    title: 'T-Mobile Change of Responsibility (COR) & 4-Line Cap',
    severity: 'High Impact',
    category: 'Migration Trap',
    summary:
      'Moving from T-Mobile Business to T-Mobile Consumer (T-Mix) is treated as an internal Transfer, NOT a new customer switch—and consumer promos hard-cap at 4 phones.',
    detail:
      'You would need to leave T-Mobile for 90+ days to qualify as a new consumer switcher, and even then, lines 5 and 6 would pay full $1,199.99 retail on T-Mix.'
  },
  {
    id: 'tax-incl',
    title: 'Grandfathered Tax-Inclusive T-Mobile Plan Warning',
    severity: 'Financial Catch',
    category: 'Legacy Perks',
    summary:
      'If your Business Unlimited Ultimate plan was opened before July 2024, lines 1–5 may have Taxes & Fees Included. Moving to SuperMobile permanently destroys that perk.',
    detail:
      'Always check your PDF bill before letting a rep move you to SuperMobile. Losing tax-inclusive pricing adds ~$33/mo ($1,186 over 36 mos) in recovery fees.'
  },
  {
    id: 'priority-cap',
    title: '5GB Priority Data Catch on Entry Plans',
    severity: 'Logistics / Timing',
    category: 'Network Speed',
    summary:
      'AT&T Business Standard 3.0 ($30/line) only includes 5GB of priority data before traffic can slow down during network congestion.',
    detail:
      'For business users who tether, attend video calls on the road, or work in busy metros, stepping up $10/line to Advanced 3.0 (Unlimited priority + 100GB hotspot) avoids throttling headaches.'
  },
  {
    id: 'sales-tax',
    title: 'Sales Tax Due Day 1 on Full $7,200 Retail',
    severity: 'Financial Catch',
    category: 'Upfront Cash',
    summary:
      'Even on "$0/mo" promotional phones, state sales tax is charged upfront on the full $1,199.99 retail price per device ($432 at 6% PA tax for 6 phones).',
    detail:
      'Factor this Day-1 cash outlay—plus any non-waived $35/line activation fees—into your December/January budget.'
  }
];

const INITIAL_CHECKLIST = [
  { id: 'c1', text: 'Wait until your final December T-Mobile installment & bill credit fully post (do not pay off 1 day early and forfeit the last credit).', done: false },
  { id: 'c2', text: 'Request SIM Unlock for all 6 T-Mobile phones BEFORE porting out (much harder to unlock after an account closes).', done: false },
  { id: 'c3', text: 'Grab your T-Mobile Business Account Number and generate a Number Transfer PIN (valid for 7 days).', done: false },
  { id: 'c4', text: 'NEVER cancel your T-Mobile lines manually — porting your numbers to AT&T or Verizon automatically cancels them.', done: false },
  { id: 'c5', text: 'If trading in, photograph each phone screen/back/IMEI and ship within the 30-day return window using tracked carrier labels.', done: false },
  { id: 'c6', text: 'Set up Bank Account (ACH) AutoPay immediately on Day 1 to lock in the full $5–$10/line/mo discount.', done: false }
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const fmt = (n) => {
  const abs = Math.abs(n);
  const formatted = abs.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return n < 0 ? `-$${formatted}` : `$${formatted}`;
};

const fmtDec = (n) => {
  const abs = Math.abs(n);
  const formatted = abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return n < 0 ? `-$${formatted}` : `$${formatted}`;
};

function calculatePlanMetrics(plan, params) {
  const {
    numLines,
    horizon,
    keptValueMode,
    autoPay,
    taxRate,
    tmoUltMonthly,
    tmoUltTaxIncl,
    tmoSuperFreeLine,
    attOnlineCredit,
    attSignatureDiscount
  } = params;

  // 1. Base Monthly Plan Cost
  let baseMonthly = 0;
  if (plan.isTmoUlt) {
    baseMonthly = (tmoUltMonthly / 6) * numLines;
  } else if (plan.isTmoSuper) {
    baseMonthly = tmoSuperFreeLine ? Math.max(1, numLines - 1) * 50 : numLines * 50;
  } else if (plan.isTmoCore) {
    baseMonthly = tmoSuperFreeLine ? Math.max(1, numLines - 1) * 25 : numLines * 25;
  } else if (plan.isVzwPro) {
    const multiLineCredit = numLines >= 4 ? 40 : 0;
    baseMonthly = 30 * numLines + 50 * numLines - multiLineCredit;
  } else if (plan.hasAttSignature) {
    baseMonthly = (attSignatureDiscount ? 40 : 50) * numLines;
  } else {
    baseMonthly = plan.basePerLine * numLines;
  }

  // 2. AutoPay Penalty Monthly
  let autoPayPenaltyPerLine = 0;
  if (plan.carrier === 'AT&T') {
    if (autoPay === 'debit') autoPayPenaltyPerLine = 5;
    if (autoPay === 'credit') autoPayPenaltyPerLine = 10;
  } else if (plan.carrier === 'Verizon') {
    if (autoPay === 'credit') autoPayPenaltyPerLine = 10;
  } else if (plan.carrier === 'T-Mobile') {
    if (autoPay === 'credit') autoPayPenaltyPerLine = 5;
  }
  const autoPayPenaltyMonthly = autoPayPenaltyPerLine * numLines;

  // 3. Carrier Surcharges Monthly
  const surchargePerLine = plan.isTmoUlt && tmoUltTaxIncl ? 0 : plan.surchargePerLine;
  const surchargesMonthly = surchargePerLine * numLines;

  // 4. Online Switcher Credit (AT&T Consumer $200/line over 36 mos)
  const onlineCreditMonthly =
    plan.hasAttOnlineCredit && attOnlineCredit ? (200 / 36) * numLines : 0;
  const onlineCreditMonths = Math.min(horizon, 36);
  const totalOnlineCredits = onlineCreditMonthly * onlineCreditMonths;

  // 5. Device Payments & Early Exit Logic
  const totalRetail = PHONE_RETAIL * numLines;
  const qualifyingLines = plan.promoLineCap ? Math.min(numLines, plan.promoLineCap) : numLines;
  const totalPromoValue = plan.promoPerLine * qualifyingLines;

  let monthlyDeviceNet = 0;
  let totalDevicePaidInHorizon = 0;
  let earlyExitBalance = 0;

  if (plan.lockInMonths === 0) {
    // Buy Direct / Unlocked
    monthlyDeviceNet = 0;
    totalDevicePaidInHorizon = totalRetail;
    earlyExitBalance = 0;
  } else {
    const netDeviceTotalOverTerm = Math.max(0, totalRetail - totalPromoValue);
    monthlyDeviceNet = netDeviceTotalOverTerm / plan.lockInMonths;

    const monthsPaid = Math.min(horizon, plan.lockInMonths);
    totalDevicePaidInHorizon = monthlyDeviceNet * monthsPaid;

    // If horizon < lockInMonths (e.g., 24-mo horizon on a 36-mo plan), leaving early forfeits remaining credits
    if (horizon < plan.lockInMonths) {
      const remainingMonths = plan.lockInMonths - horizon;
      // Remaining uncredited retail balance owed upon early exit
      earlyExitBalance = (remainingMonths / plan.lockInMonths) * totalRetail;
    }
  }

  // 6. Upfront Cash Due Day 1 (Sales tax on full retail + Activation fees)
  const salesTax = totalRetail * (taxRate / 100);
  const activationTotal = plan.activationPerLine * numLines;
  const upfrontDay1 = salesTax + activationTotal;

  // 7. Kept Phones Cash Value (only when No Trade-In Required)
  let keptPhoneCredit = 0;
  if (!plan.tradeInRequired) {
    if (keptValueMode === 'apple') {
      keptPhoneCredit = (3370 / 6) * numLines;
    } else if (keptValueMode === 'private') {
      keptPhoneCredit = (4150 / 6) * numLines;
    }
  }

  // 8. Totals over Horizon
  const totalPlanCost = baseMonthly * horizon;
  const totalAutoPayPenalty = autoPayPenaltyMonthly * horizon;
  const totalSurcharges = surchargesMonthly * horizon;

  const grossOutOfPocket =
    totalPlanCost +
    totalAutoPayPenalty +
    totalSurcharges +
    totalDevicePaidInHorizon +
    earlyExitBalance +
    upfrontDay1 -
    totalOnlineCredits;

  const trueNetCost = grossOutOfPocket - keptPhoneCredit;
  const effectiveMonthly = trueNetCost / horizon;
  const recurringMonthlyBill =
    baseMonthly + autoPayPenaltyMonthly + surchargesMonthly + monthlyDeviceNet - onlineCreditMonthly;

  return {
    ...plan,
    baseMonthly,
    autoPayPenaltyMonthly,
    surchargesMonthly,
    onlineCreditMonthly,
    monthlyDeviceNet,
    recurringMonthlyBill,
    totalPlanCost,
    totalAutoPayPenalty,
    totalSurcharges,
    totalDevicePaidInHorizon,
    earlyExitBalance,
    totalOnlineCredits,
    salesTax,
    activationTotal,
    upfrontDay1,
    keptPhoneCredit,
    grossOutOfPocket,
    trueNetCost,
    effectiveMonthly
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation Tab
  const [activeTab, setActiveTab] = useState('rankings');

  // Filters & Sorting
  const [carrierFilter, setCarrierFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [tradeFilter, setTradeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('trueNetCost');
  const [controlsOpen, setControlsOpen] = useState(true);

  // Scenario Parameters
  const [numLines, setNumLines] = useState(6);
  const [horizon, setHorizon] = useState(36);
  const [keptValueMode, setKeptValueMode] = useState('apple');
  const [autoPay, setAutoPay] = useState('bank');
  const [taxRate, setTaxRate] = useState(6.0);
  const [tmoUltMonthly, setTmoUltMonthly] = useState(240);
  const [tmoUltTaxIncl, setTmoUltTaxIncl] = useState(false);
  const [tmoSuperFreeLine, setTmoSuperFreeLine] = useState(true);
  const [attOnlineCredit, setAttOnlineCredit] = useState(true);
  const [attSignatureDiscount, setAttSignatureDiscount] = useState(false);

  // Expanded plan row in Tab 1
  const [expandedId, setExpandedId] = useState('att-biz-adv');

  // Pinned plans for Tab 2 Side-by-Side Matrix (up to 4)
  const [pinnedIds, setPinnedIds] = useState([
    'att-biz-adv',
    'att-con-extra',
    'tmo-biz-ult',
    'vzw-biz-trade'
  ]);

  // Fleet Optimizer State (Tab 3)
  const [fleet, setFleet] = useState(INITIAL_FLEET);

  // Checklist State (Tab 4)
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);

  // Compute metrics for all 14 plans
  const allComputedPlans = useMemo(() => {
    const params = {
      numLines,
      horizon,
      keptValueMode,
      autoPay,
      taxRate,
      tmoUltMonthly,
      tmoUltTaxIncl,
      tmoSuperFreeLine,
      attOnlineCredit,
      attSignatureDiscount
    };
    return PLANS.map((p) => calculatePlanMetrics(p, params));
  }, [
    numLines,
    horizon,
    keptValueMode,
    autoPay,
    taxRate,
    tmoUltMonthly,
    tmoUltTaxIncl,
    tmoSuperFreeLine,
    attOnlineCredit,
    attSignatureDiscount
  ]);

  // Filtered & Sorted Plans for Tab 1
  const filteredPlans = useMemo(() => {
    return allComputedPlans
      .filter((p) => (carrierFilter === 'All' ? true : p.carrier === carrierFilter))
      .filter((p) => (typeFilter === 'All' ? true : p.type === typeFilter))
      .filter((p) => {
        if (tradeFilter === 'All') return true;
        if (tradeFilter === 'Trade-In') return p.tradeInRequired;
        return !p.tradeInRequired;
      })
      .sort((a, b) => {
        if (sortBy === 'trueNetCost') return a.trueNetCost - b.trueNetCost;
        if (sortBy === 'grossOutOfPocket') return a.grossOutOfPocket - b.grossOutOfPocket;
        if (sortBy === 'recurringMonthlyBill') return a.recurringMonthlyBill - b.recurringMonthlyBill;
        if (sortBy === 'lockInMonths') return a.lockInMonths - b.lockInMonths || a.trueNetCost - b.trueNetCost;
        return 0;
      });
  }, [allComputedPlans, carrierFilter, typeFilter, tradeFilter, sortBy]);

  // Top 3 Dynamic KPI Winners
  const winners = useMemo(() => {
    const pool = filteredPlans.length > 0 ? filteredPlans : allComputedPlans;
    const lowestNet = [...pool].sort((a, b) => a.trueNetCost - b.trueNetCost)[0];
    const shortestLock = [...pool]
      .filter((p) => !p.isTrap)
      .sort((a, b) => {
        // Prioritize 24-mo or 0-mo with strong net cost
        if (a.lockInMonths !== b.lockInMonths) return a.lockInMonths - b.lockInMonths;
        return a.trueNetCost - b.trueNetCost;
      })[0];
    const bestNoTrade = [...pool]
      .filter((p) => !p.tradeInRequired && !p.isTrap)
      .sort((a, b) => a.trueNetCost - b.trueNetCost)[0];
    return { lowestNet, shortestLock, bestNoTrade };
  }, [filteredPlans, allComputedPlans]);

  // Max gross cost for scaling horizontal stacked bars
  const maxBarScale = useMemo(() => {
    return Math.max(...allComputedPlans.map((p) => p.grossOutOfPocket), 1);
  }, [allComputedPlans]);

  // Pin / Unpin handler
  const togglePin = (id) => {
    setPinnedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  // Reset all controls
  const resetControls = () => {
    setCarrierFilter('All');
    setTypeFilter('All');
    setTradeFilter('All');
    setSortBy('trueNetCost');
    setNumLines(6);
    setHorizon(36);
    setKeptValueMode('apple');
    setAutoPay('bank');
    setTaxRate(6.0);
    setTmoUltMonthly(240);
    setTmoUltTaxIncl(false);
    setTmoSuperFreeLine(true);
    setAttOnlineCredit(true);
    setAttSignatureDiscount(false);
  };

  // Fleet Optimizer Calculations (Tab 3)
  const fleetStats = useMemo(() => {
    let upgradedCount = 0;
    let keptCashValue = 0;
    let tradedInCount = 0;
    let skippedCount = 0;
    let carrierPromoEarned = 0;

    fleet.forEach((line) => {
      if (line.action === 'skip') {
        skippedCount += 1;
      } else if (line.action === 'trade-in') {
        upgradedCount += 1;
        tradedInCount += 1;
        carrierPromoEarned += 1200;
      } else {
        // keep-sell on a No-Trade-In promo (e.g. AT&T)
        upgradedCount += 1;
        keptCashValue += Number(line.value) || 0;
        carrierPromoEarned += 1199.99;
      }
    });

    const retailNewPhones = upgradedCount * PHONE_RETAIL;
    const netSavingsVsRetail = carrierPromoEarned + keptCashValue;
    return {
      upgradedCount,
      tradedInCount,
      skippedCount,
      keptCashValue,
      retailNewPhones,
      carrierPromoEarned,
      netSavingsVsRetail
    };
  }, [fleet]);

  const updateFleetLine = (id, field, val) => {
    setFleet((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const toggleChecklist = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* =================================================================== */}
      {/* TOP HEADER                                                          */}
      {/* =================================================================== */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white">
                  <Smartphone className="w-4 h-4" />
                </span>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  iPhone 18 Pro — {numLines}-Line Carrier &amp; Promo Decision Lab
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                AT&amp;T vs. T-Mobile vs. Verizon (Business &amp; Consumer) • Base storage is{' '}
                <span className="font-semibold text-slate-700">256GB ($1,199.99)</span> — Apple does not make a 128GB iPhone 18 Pro.
              </p>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {[
                { id: 'rankings', label: 'Rankings & Costs', icon: TrendingDown },
                { id: 'matrix', label: `Compare (${pinnedIds.length})`, icon: ArrowRightLeft },
                { id: 'fleet', label: '6-Phone Optimizer', icon: Layers },
                { id: 'traps', label: 'Hidden Traps', icon: ShieldAlert }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* ================================================================= */}
        {/* INTERACTIVE SCENARIO CONTROLS PANEL                               */}
        {/* ================================================================= */}
        {(activeTab === 'rankings' || activeTab === 'matrix') && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setControlsOpen(!controlsOpen)}
                className="flex items-center gap-2 text-sm font-bold text-slate-800"
              >
                <Sliders className="w-4 h-4 text-slate-600" />
                <span>Scenario Parameters &amp; Filters</span>
                <span className="text-xs font-normal text-slate-500 hidden sm:inline">
                  ({numLines} lines • {horizon}-mo horizon • {autoPay} AutoPay • {taxRate}% tax)
                </span>
                {controlsOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              <button
                onClick={resetControls}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-md hover:bg-slate-200/60 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {controlsOpen && (
              <div className="p-5 space-y-5">
                {/* Row 1: Quick Filters */}
                {activeTab === 'rankings' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-4 border-b border-slate-100">
                    {/* Carrier */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Carrier
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {['All', 'AT&T', 'T-Mobile', 'Verizon'].map((c) => (
                          <button
                            key={c}
                            onClick={() => setCarrierFilter(c)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                              carrierFilter === c
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Account Type */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Account Type
                      </label>
                      <div className="flex gap-1">
                        {['All', 'Business', 'Consumer'].map((t) => (
                          <button
                            key={t}
                            onClick={() => setTypeFilter(t)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                              typeFilter === t
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Trade-In */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Trade-In Requirement
                      </label>
                      <div className="flex gap-1">
                        {[
                          { id: 'All', label: 'All' },
                          { id: 'No Trade-In', label: 'No Trade-In' },
                          { id: 'Trade-In', label: 'Trade-In' }
                        ].map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setTradeFilter(t.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                              tradeFilter === t.id
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sort */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Sort Plans By
                      </label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-semibold bg-slate-100 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      >
                        <option value="trueNetCost">Lowest True Net Cost</option>
                        <option value="grossOutOfPocket">Lowest Gross Out-of-Pocket</option>
                        <option value="recurringMonthlyBill">Lowest Monthly Bill</option>
                        <option value="lockInMonths">Shortest Lock-In Term</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Row 2: Core Financial Sliders & Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* Lines */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-600">Number of Lines</span>
                      <span className="text-slate-900 font-bold">{numLines} lines</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={10}
                      value={numLines}
                      onChange={(e) => setNumLines(Number(e.target.value))}
                      className="w-full accent-slate-900"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                      <span>4</span>
                      <span>6 (Your Team)</span>
                      <span>10</span>
                    </div>
                  </div>

                  {/* Horizon */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Time Horizon
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[36, 24].map((h) => (
                        <button
                          key={h}
                          onClick={() => setHorizon(h)}
                          className={`py-1.5 rounded-lg text-xs font-bold transition ${
                            horizon === h
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {h} Months
                        </button>
                      ))}
                    </div>
                    {horizon === 24 && (
                      <p className="text-[10px] text-amber-700 mt-1.5 font-medium">
                        Includes early-exit payoff on 36-mo plans!
                      </p>
                    )}
                  </div>

                  {/* Kept Phones Value */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Credit Kept Phones (No-Trade)
                    </span>
                    <select
                      value={keptValueMode}
                      onChange={(e) => setKeptValueMode(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-800"
                    >
                      <option value="apple">Apple Direct ({fmt((3370 / 6) * numLines)})</option>
                      <option value="private">Private Resale ({fmt((4150 / 6) * numLines)})</option>
                      <option value="none">Ignore Kept Value ($0)</option>
                    </select>
                  </div>

                  {/* AutoPay Method */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                      AutoPay Method
                    </span>
                    <select
                      value={autoPay}
                      onChange={(e) => setAutoPay(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-800"
                    >
                      <option value="bank">Bank / ACH (Full Discount)</option>
                      <option value="debit">Debit Card (AT&amp;T +$5/ln)</option>
                      <option value="credit">Credit Card (Penalties!)</option>
                    </select>
                  </div>

                  {/* Sales Tax */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-600">Sales Tax (Day 1)</span>
                      <span className="text-slate-900 font-bold">{taxRate.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.5}
                      value={taxRate}
                      onChange={(e) => setTaxRate(Number(e.target.value))}
                      className="w-full accent-slate-900"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                      <span>0%</span>
                      <span>6% (PA)</span>
                      <span>10%</span>
                    </div>
                  </div>
                </div>

                {/* Row 3: Carrier-Specific Fine-Tuning */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                  {/* T-Mobile Existing Ultimate */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#E20074]/5 border border-[#E20074]/20 rounded-xl px-3.5 py-2.5">
                    <div>
                      <span className="text-[11px] font-bold text-[#B8005E] uppercase">
                        Your Current T-Mo Ultimate
                      </span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-600">6-Line Base:</span>
                        <input
                          type="number"
                          value={tmoUltMonthly}
                          onChange={(e) => setTmoUltMonthly(Math.max(100, Number(e.target.value)))}
                          className="w-20 px-2 py-0.5 text-xs font-bold bg-white border border-slate-300 rounded-md"
                        />
                        <span className="text-xs text-slate-500">/mo</span>
                      </div>
                    </div>
                    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={tmoUltTaxIncl}
                        onChange={(e) => setTmoUltTaxIncl(e.target.checked)}
                        className="rounded accent-[#E20074]"
                      />
                      Tax-Inclusive?
                    </label>
                  </div>

                  {/* T-Mobile SuperMobile 3rd Line Free */}
                  <div className="flex items-center justify-between gap-2 bg-[#E20074]/5 border border-[#E20074]/20 rounded-xl px-3.5 py-2.5">
                    <div>
                      <span className="text-[11px] font-bold text-[#B8005E] uppercase">
                        T-Mo SuperMobile / Core
                      </span>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tmoSuperFreeLine ? '$250/mo (w/ 3rd Line Free)' : '$300/mo (Standard Rate)'}
                      </p>
                    </div>
                    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={tmoSuperFreeLine}
                        onChange={(e) => setTmoSuperFreeLine(e.target.checked)}
                        className="rounded accent-[#E20074]"
                      />
                      3rd Line Free
                    </label>
                  </div>

                  {/* AT&T Extra Savings */}
                  <div className="flex flex-col justify-center gap-1.5 bg-[#00A8E0]/5 border border-[#00A8E0]/20 rounded-xl px-3.5 py-2.5">
                    <span className="text-[11px] font-bold text-[#0077A3] uppercase">
                      AT&amp;T Consumer Discounts
                    </span>
                    <div className="flex flex-wrap gap-3">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={attOnlineCredit}
                          onChange={(e) => setAttOnlineCredit(e.target.checked)}
                          className="rounded accent-[#00A8E0]"
                        />
                        $200/ln Online Credit
                      </label>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={attSignatureDiscount}
                          onChange={(e) => setAttSignatureDiscount(e.target.checked)}
                          className="rounded accent-[#00A8E0]"
                        />
                        20% Signature (Prem 2.0)
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ================================================================= */}
        {/* TAB 1: RANKINGS & COST BREAKDOWN                                  */}
        {/* ================================================================= */}
        {activeTab === 'rankings' && (
          <div className="space-y-6">
            {/* Top 3 Dynamic KPI Winner Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Winner 1: Lowest True Net Cost */}
              {winners.lowestNet && (
                <div className="bg-white rounded-2xl border-2 border-emerald-500/30 p-5 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <Award className="w-3.5 h-3.5" /> Lowest True Net Cost
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        CARRIER_STYLES[winners.lowestNet.carrier].badge
                      }`}
                    >
                      {winners.lowestNet.carrier}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {winners.lowestNet.shortName}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {fmt(winners.lowestNet.trueNetCost)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      over {horizon} mos ({fmt(winners.lowestNet.effectiveMonthly)}/mo eff.)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    {winners.lowestNet.tradeInRequired
                      ? 'Requires trade-in'
                      : `Keep all ${numLines} phones (${fmt(winners.lowestNet.keptPhoneCredit)} value)`}{' '}
                    • {winners.lowestNet.lockInMonths}-mo lock-in
                  </p>
                </div>
              )}

              {/* Winner 2: Shortest Lock-In */}
              {winners.shortestLock && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> Shortest Lock-In
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        CARRIER_STYLES[winners.shortestLock.carrier].badge
                      }`}
                    >
                      {winners.shortestLock.carrier}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {winners.shortestLock.shortName}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {winners.shortestLock.lockInMonths === 0
                        ? '0 Months'
                        : `${winners.shortestLock.lockInMonths} Months`}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      ({fmt(winners.shortestLock.trueNetCost)} net)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    {winners.shortestLock.unlockPolicy}
                  </p>
                </div>
              )}

              {/* Winner 3: Best Keep Your Phones */}
              {winners.bestNoTrade && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" /> Best &quot;Keep Phones&quot; Deal
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        CARRIER_STYLES[winners.bestNoTrade.carrier].badge
                      }`}
                    >
                      {winners.bestNoTrade.carrier}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {winners.bestNoTrade.shortName}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {fmt(winners.bestNoTrade.trueNetCost)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      ({fmt(winners.bestNoTrade.effectiveMonthly)}/mo eff.)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    No trade-in required • Keep {fmt(winners.bestNoTrade.keptPhoneCredit)} in phone value
                  </p>
                </div>
              )}
            </div>

            {/* Stacked Bar Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <span className="font-bold text-slate-800">Cost Bar Legend:</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-slate-800 inline-block" /> Plan + AutoPay
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" /> Carrier Fees + Day-1
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-rose-500 inline-block" /> Net Device / Early Exit
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" /> Kept Phone Credit
                </span>
              </div>
              <span className="text-xs text-slate-500">
                Showing {filteredPlans.length} of {PLANS.length} plans • Click any row for full itemized receipt
              </span>
            </div>

            {/* Plan List with Stacked Bars */}
            <div className="space-y-3">
              {filteredPlans.map((plan, index) => {
                const style = CARRIER_STYLES[plan.carrier];
                const isExpanded = expandedId === plan.id;
                const isPinned = pinnedIds.includes(plan.id);

                // Bar widths as % of maxBarScale
                const planPct = ((plan.totalPlanCost + plan.totalAutoPayPenalty) / maxBarScale) * 100;
                const feesPct = ((plan.totalSurcharges + plan.upfrontDay1) / maxBarScale) * 100;
                const devPct =
                  ((plan.totalDevicePaidInHorizon + plan.earlyExitBalance) / maxBarScale) * 100;

                return (
                  <div
                    key={plan.id}
                    className={`bg-white rounded-2xl border transition-all ${
                      plan.isTrap
                        ? 'border-rose-300 bg-rose-50/20'
                        : isExpanded
                        ? 'border-slate-400 shadow-md'
                        : 'border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    {/* Main Row */}
                    <div
                      onClick={() => setExpandedId(isExpanded ? null : plan.id)}
                      className="p-4 sm:p-5 cursor-pointer"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Left: Rank + Identity */}
                        <div className="flex items-start gap-3 min-w-0 lg:w-5/12">
                          <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center mt-0.5">
                            #{index + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${style.badge}`}
                              >
                                {plan.carrier}
                              </span>
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                                {plan.type}
                              </span>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                                  plan.tradeInRequired
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {plan.tradeInRequired ? 'Trade-In Req' : 'No Trade-In'}
                              </span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                                {plan.lockInMonths === 0 ? 'No Lock-In' : `${plan.lockInMonths}m Lock`}
                              </span>
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                              {plan.name}{' '}
                              <span className="font-normal text-slate-500 text-xs">
                                ({plan.subtitle})
                              </span>
                            </h3>

                            {plan.highlight && (
                              <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                                {plan.highlight}
                              </p>
                            )}
                            {plan.trapFlag && (
                              <p className="text-xs font-semibold text-rose-700 mt-1 flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                                {plan.trapFlag}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Middle: Stacked Bar */}
                        <div className="lg:w-4/12 space-y-1.5">
                          <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div
                              style={{ width: `${Math.min(100, planPct)}%` }}
                              className="bg-slate-800 h-full"
                              title={`Plan + AutoPay: ${fmt(plan.totalPlanCost + plan.totalAutoPayPenalty)}`}
                            />
                            <div
                              style={{ width: `${Math.min(100, feesPct)}%` }}
                              className="bg-amber-400 h-full"
                              title={`Fees + Upfront: ${fmt(plan.totalSurcharges + plan.upfrontDay1)}`}
                            />
                            <div
                              style={{ width: `${Math.min(100, devPct)}%` }}
                              className="bg-rose-500 h-full"
                              title={`Device + Early Exit: ${fmt(plan.totalDevicePaidInHorizon + plan.earlyExitBalance)}`}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>
                              Gross: <strong className="text-slate-700">{fmt(plan.grossOutOfPocket)}</strong>
                            </span>
                            {plan.keptPhoneCredit > 0 && (
                              <span className="text-emerald-700 font-semibold">
                                -{fmt(plan.keptPhoneCredit)} kept phones
                              </span>
                            )}
                            <span>
                              Day 1: <strong className="text-slate-700">{fmt(plan.upfrontDay1)}</strong>
                            </span>
                          </div>
                        </div>

                        {/* Right: Key Numbers + Pin */}
                        <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-3/12">
                          <div className="text-left lg:text-right">
                            <div className="text-lg sm:text-xl font-extrabold text-slate-900">
                              {fmt(plan.trueNetCost)}
                            </div>
                            <div className="text-xs font-semibold text-slate-500">
                              {fmt(plan.effectiveMonthly)}/mo eff. • {fmt(plan.recurringMonthlyBill)}/mo bill
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePin(plan.id);
                              }}
                              title={isPinned ? 'Pinned to Compare' : 'Pin to Compare'}
                              className={`p-2 rounded-lg border text-xs font-semibold transition ${
                                isPinned
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <Pin className="w-3.5 h-3.5" />
                            </button>
                            <div className="text-slate-400">
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Receipt & Details */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/60 rounded-b-2xl">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                          {/* Itemized Receipt */}
                          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-2">
                              {horizon}-Month Itemized Receipt ({numLines} Lines)
                            </h4>
                            <div className="flex justify-between">
                              <span className="text-slate-600">
                                Base Plan ({fmtDec(plan.baseMonthly)}/mo × {horizon})
                              </span>
                              <span className="font-semibold">{fmt(plan.totalPlanCost)}</span>
                            </div>
                            {plan.totalAutoPayPenalty > 0 && (
                              <div className="flex justify-between text-rose-700">
                                <span>AutoPay Penalty ({autoPay})</span>
                                <span className="font-semibold">+{fmt(plan.totalAutoPayPenalty)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span className="text-slate-600">
                                Carrier Surcharges ({fmtDec(plan.surchargesMonthly)}/mo)
                              </span>
                              <span className="font-semibold">{fmt(plan.totalSurcharges)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">
                                Net Device Cost ({plan.lockInMonths === 0 ? 'Retail' : 'After Credits'})
                              </span>
                              <span className="font-semibold">{fmt(plan.totalDevicePaidInHorizon)}</span>
                            </div>
                            {plan.earlyExitBalance > 0 && (
                              <div className="flex justify-between text-rose-700 font-semibold">
                                <span>Early-Exit Forfeited Balance (Mo 24)</span>
                                <span>+{fmt(plan.earlyExitBalance)}</span>
                              </div>
                            )}
                            {plan.totalOnlineCredits > 0 && (
                              <div className="flex justify-between text-emerald-700 font-semibold">
                                <span>AT&amp;T $200/ln Online Switcher Credit</span>
                                <span>-{fmt(plan.totalOnlineCredits)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span className="text-slate-600">
                                Day-1 Upfront (Tax {fmt(plan.salesTax)} + Act {fmt(plan.activationTotal)})
                              </span>
                              <span className="font-semibold">{fmt(plan.upfrontDay1)}</span>
                            </div>
                            <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-800">
                              <span>Gross Out-of-Pocket</span>
                              <span>{fmt(plan.grossOutOfPocket)}</span>
                            </div>
                            {plan.keptPhoneCredit > 0 && (
                              <div className="flex justify-between text-emerald-700 font-bold">
                                <span>Less: Value of {numLines} Kept Phones</span>
                                <span>-{fmt(plan.keptPhoneCredit)}</span>
                              </div>
                            )}
                            <div className="border-t border-slate-300 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                              <span>True Net Cost ({horizon} mos)</span>
                              <span>{fmt(plan.trueNetCost)}</span>
                            </div>
                          </div>

                          {/* Plan Specs */}
                          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                              Key Terms &amp; Fine Print
                            </h4>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                                Trade-In Rule
                              </span>
                              <span className="text-slate-800 font-medium">{plan.tradeInNote}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                                Data &amp; Hotspot
                              </span>
                              <span className="text-slate-800 font-medium">{plan.dataHotspot}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                                Phone Unlock Policy
                              </span>
                              <span className="text-slate-800 font-medium">{plan.unlockPolicy}</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                                Activation &amp; Surcharges
                              </span>
                              <span className="text-slate-800 font-medium">
                                {plan.activationNote} • {plan.surchargeNote}
                              </span>
                            </div>
                          </div>

                          {/* Pros & Cons */}
                          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                            <div>
                              <h4 className="font-bold text-emerald-700 uppercase tracking-wider text-[11px] mb-1.5">
                                Why Consider It
                              </h4>
                              <ul className="space-y-1">
                                {plan.pros.map((pro, i) => (
                                  <li key={i} className="flex items-start gap-1.5 text-slate-700">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                    <span>{pro}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-bold text-rose-700 uppercase tracking-wider text-[11px] mb-1.5">
                                Watch Outs
                              </h4>
                              <ul className="space-y-1">
                                {plan.cons.map((con, i) => (
                                  <li key={i} className="flex items-start gap-1.5 text-slate-700">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                                    <span>{con}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: SIDE-BY-SIDE MATRIX                                        */}
        {/* ================================================================= */}
        {activeTab === 'matrix' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Side-by-Side Comparison Matrix
                </h2>
                <p className="text-xs text-slate-500">
                  Swap any column using the dropdowns below. Green highlights mark the winning value in each row.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {numLines} Lines • {horizon}-Month Horizon
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 w-48">
                      Comparison Metric
                    </th>
                    {pinnedIds.map((pid, colIdx) => {
                      const plan = allComputedPlans.find((p) => p.id === pid) || allComputedPlans[0];
                      const style = CARRIER_STYLES[plan.carrier];
                      return (
                        <th key={colIdx} className="p-4 align-top border-l border-slate-200">
                          <span
                            className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-md mb-2 ${style.badge}`}
                          >
                            {plan.carrier} • {plan.type}
                          </span>
                          <select
                            value={pid}
                            onChange={(e) => {
                              const next = [...pinnedIds];
                              next[colIdx] = e.target.value;
                              setPinnedIds(next);
                            }}
                            className="w-full text-xs font-bold text-slate-900 bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-slate-900"
                          >
                            {PLANS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.shortName}
                              </option>
                            ))}
                          </select>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {(() => {
                    const cols = pinnedIds.map(
                      (pid) => allComputedPlans.find((p) => p.id === pid) || allComputedPlans[0]
                    );
                    const minTrueNet = Math.min(...cols.map((c) => c.trueNetCost));
                    const minGross = Math.min(...cols.map((c) => c.grossOutOfPocket));
                    const minMonthly = Math.min(...cols.map((c) => c.recurringMonthlyBill));
                    const minLock = Math.min(...cols.map((c) => c.lockInMonths));
                    const minUpfront = Math.min(...cols.map((c) => c.upfrontDay1));
                    const minFees = Math.min(...cols.map((c) => c.surchargesMonthly));

                    const rows = [
                      {
                        label: 'Account Type',
                        render: (c) => (
                          <span className="font-semibold text-slate-800">{c.type}</span>
                        )
                      },
                      {
                        label: 'Monthly Base Plan',
                        render: (c) => `${fmtDec(c.baseMonthly)}/mo`
                      },
                      {
                        label: 'AutoPay Penalty',
                        render: (c) =>
                          c.autoPayPenaltyMonthly > 0 ? (
                            <span className="text-rose-600 font-semibold">
                              +{fmt(c.autoPayPenaltyMonthly)}/mo
                            </span>
                          ) : (
                            <span className="text-emerald-700 font-semibold">$0/mo</span>
                          )
                      },
                      {
                        label: 'Monthly Carrier Fees',
                        render: (c) => `${fmtDec(c.surchargesMonthly)}/mo`,
                        isWinner: (c) => c.surchargesMonthly === minFees
                      },
                      {
                        label: 'Monthly Device (After Credits)',
                        render: (c) =>
                          c.lockInMonths === 0
                            ? 'Bought Direct'
                            : `${fmtDec(c.monthlyDeviceNet)}/mo`
                      },
                      {
                        label: 'Est. Recurring Monthly Bill',
                        render: (c) => <span className="font-bold">{fmt(c.recurringMonthlyBill)}/mo</span>,
                        isWinner: (c) => c.recurringMonthlyBill === minMonthly
                      },
                      {
                        label: 'Upfront Cash Due Day 1',
                        render: (c) => (
                          <div>
                            <span className="font-bold">{fmt(c.upfrontDay1)}</span>
                            <div className="text-[10px] text-slate-400">
                              Tax {fmt(c.salesTax)} + Act {fmt(c.activationTotal)}
                            </div>
                          </div>
                        ),
                        isWinner: (c) => c.upfrontDay1 === minUpfront
                      },
                      {
                        label: 'Lock-In Duration',
                        render: (c) =>
                          c.lockInMonths === 0 ? '0 Months' : `${c.lockInMonths} Months`,
                        isWinner: (c) => c.lockInMonths === minLock
                      },
                      {
                        label: 'Trade-In Required?',
                        render: (c) =>
                          c.tradeInRequired ? (
                            <span className="text-amber-700 font-semibold">Yes</span>
                          ) : (
                            <span className="text-emerald-700 font-bold">No (Keep Phones)</span>
                          ),
                        isWinner: (c) => !c.tradeInRequired
                      },
                      {
                        label: 'Kept Phones Cash Value',
                        render: (c) =>
                          c.keptPhoneCredit > 0 ? (
                            <span className="text-emerald-700 font-bold">
                              +{fmt(c.keptPhoneCredit)}
                            </span>
                          ) : (
                            '$0'
                          )
                      },
                      {
                        label: 'Promo Line Cap',
                        render: (c) =>
                          c.promoLineCap ? (
                            <span className="text-rose-600 font-bold">Max {c.promoLineCap} lines</span>
                          ) : (
                            'No 4-line cap'
                          )
                      },
                      {
                        label: 'Phone Unlock Policy',
                        render: (c) => c.unlockPolicy
                      },
                      {
                        label: 'Priority Data & Hotspot',
                        render: (c) => c.dataHotspot
                      },
                      {
                        label: `${horizon}-Mo Gross Out-of-Pocket`,
                        render: (c) => <span className="font-bold">{fmt(c.grossOutOfPocket)}</span>,
                        isWinner: (c) => c.grossOutOfPocket === minGross
                      },
                      {
                        label: `${horizon}-Mo TRUE NET COST`,
                        isTotalRow: true,
                        render: (c) => (
                          <div>
                            <div className="text-base font-extrabold text-slate-900">
                              {fmt(c.trueNetCost)}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500">
                              {fmt(c.effectiveMonthly)}/mo effective
                            </div>
                          </div>
                        ),
                        isWinner: (c) => c.trueNetCost === minTrueNet
                      }
                    ];

                    return rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={row.isTotalRow ? 'bg-slate-50/90 border-t-2 border-slate-300' : ''}
                      >
                        <td className="p-3.5 font-semibold text-slate-700 bg-slate-50/40">
                          {row.label}
                        </td>
                        {cols.map((col, cIdx) => {
                          const win = row.isWinner && row.isWinner(col);
                          return (
                            <td
                              key={cIdx}
                              className={`p-3.5 border-l border-slate-200 ${
                                win ? 'bg-emerald-50/70 text-emerald-950' : 'text-slate-700'
                              }`}
                            >
                              {row.render(col)}
                            </td>
                          );
                        })}
                      </tr>
                    ));
                  })()}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: 6-PHONE FLEET OPTIMIZER                                    */}
        {/* ================================================================= */}
        {activeTab === 'fleet' && (
          <div className="space-y-6">
            {/* Line 6 Special Callout */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-amber-950">
                  Smart Move Alert: Line 6 (iPhone 17 Pro) Leaves the Most Value on the Table
                </h3>
                <p className="text-xs sm:text-sm text-amber-900/90 mt-1">
                  Carrier trade-in promos (like T-Mobile R902 or Verizon Business) pay the exact same{' '}
                  <strong>$1,200</strong> whether you hand over a 4-year-old iPhone 13 or a 1-year-old{' '}
                  <strong>iPhone 17 Pro (worth ~$740 Apple Direct / ~$850+ private)</strong>. On an{' '}
                  <strong>AT&amp;T No-Trade-In</strong> plan, Line 6 gets the $1,199.99 iPhone 18 Pro{' '}
                  <em>and</em> keeps the $740+ cash value of the 17 Pro. If you stay on T-Mobile, consider
                  having Line 6 skip upgrading this year!
                </p>
              </div>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <span className="text-xs font-bold uppercase text-slate-400">
                  New Phones Retail ({fleetStats.upgradedCount} Upgraded)
                </span>
                <div className="text-2xl font-extrabold text-slate-900 mt-1">
                  {fmt(fleetStats.retailNewPhones)}
                </div>
                <span className="text-xs text-slate-500">
                  {fleetStats.skippedCount} line(s) skipping upgrade
                </span>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <span className="text-xs font-bold uppercase text-emerald-600">
                  Kept-Phone Cash Back
                </span>
                <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                  {fmt(fleetStats.keptCashValue)}
                </div>
                <span className="text-xs text-slate-500">
                  From phones kept &amp; sold on No-Trade promos
                </span>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <span className="text-xs font-bold uppercase text-indigo-600">
                  Total Combined Promo + Cash Value
                </span>
                <div className="text-2xl font-extrabold text-indigo-700 mt-1">
                  {fmt(fleetStats.netSavingsVsRetail)}
                </div>
                <span className="text-xs text-slate-500">
                  {fmt(fleetStats.carrierPromoEarned)} carrier credits + {fmt(fleetStats.keptCashValue)} cash
                </span>
              </div>
            </div>

            {/* Interactive 6-Line Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Your 6-Line Fleet Strategy Simulator
                  </h2>
                  <p className="text-xs text-slate-500">
                    Adjust resale values and test mixing Keep &amp; Sell, Trade-In, or Skipping an upgrade.
                  </p>
                </div>
                <button
                  onClick={() => setFleet(INITIAL_FLEET)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg hover:bg-slate-100"
                >
                  Reset Fleet
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                      <th className="p-3.5">Line</th>
                      <th className="p-3.5">Current Paid-Off Phone</th>
                      <th className="p-3.5">Est. Resale / Direct Value</th>
                      <th className="p-3.5">Upgrade Action</th>
                      <th className="p-3.5 text-right">Cash Kept</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {fleet.map((line) => (
                      <tr
                        key={line.id}
                        className={line.isHighlight ? 'bg-amber-50/40' : 'hover:bg-slate-50/60'}
                      >
                        <td className="p-3.5 font-bold text-slate-900">{line.label}</td>
                        <td className="p-3.5 font-medium text-slate-800">
                          {line.model}
                          {line.isHighlight && (
                            <span className="ml-2 text-[10px] font-bold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded">
                              High Value
                            </span>
                          )}
                        </td>
                        <td className="p-3.5">
                          <div className="flex items-center gap-1">
                            <span className="text-slate-400">$</span>
                            <input
                              type="number"
                              value={line.value}
                              onChange={(e) =>
                                updateFleetLine(line.id, 'value', Math.max(0, Number(e.target.value)))
                              }
                              className="w-24 px-2 py-1 font-bold text-slate-900 bg-white border border-slate-300 rounded-lg"
                            />
                          </div>
                        </td>
                        <td className="p-3.5">
                          <select
                            value={line.action}
                            onChange={(e) => updateFleetLine(line.id, 'action', e.target.value)}
                            className="px-2.5 py-1.5 font-semibold bg-white border border-slate-300 rounded-lg text-slate-800"
                          >
                            <option value="keep-sell">Keep &amp; Sell (No-Trade Promo)</option>
                            <option value="trade-in">Trade In to Carrier ($1,200 credit)</option>
                            <option value="skip">Skip Upgrade (Keep Current Phone)</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-right font-bold">
                          {line.action === 'keep-sell' ? (
                            <span className="text-emerald-700">+{fmt(line.value)}</span>
                          ) : line.action === 'skip' ? (
                            <span className="text-slate-500">Kept ($0 new spend)</span>
                          ) : (
                            <span className="text-amber-700">$0 (Traded In)</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: HIDDEN TRAPS & FINE-PRINT RADAR                            */}
        {/* ================================================================= */}
        {activeTab === 'traps' && (
          <div className="space-y-6">
            {/* Interactive December Payoff & Port-Out Checklist */}
            <div className="bg-white rounded-2xl border-2 border-slate-900/10 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-800" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    December Payoff &amp; Port-Out Timing Checklist
                  </h2>
                </div>
                <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                  {checklist.filter((c) => c.done).length} / {checklist.length} Done
                </span>
              </div>
              <div className="space-y-2">
                {checklist.map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                      item.done
                        ? 'bg-emerald-50/60 border-emerald-200 text-slate-500 line-through'
                        : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100/70 text-slate-800'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleChecklist(item.id)}
                      className="mt-0.5 rounded accent-emerald-600"
                    />
                    <span className="text-xs sm:text-sm font-medium">{item.text}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 9 Categorized Trap Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TRAPS_DATA.map((trap) => {
                const badgeClass =
                  trap.severity === 'High Impact'
                    ? 'bg-rose-100 text-rose-800'
                    : trap.severity === 'Financial Catch'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-sky-100 text-sky-800';
                return (
                  <div
                    key={trap.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${badgeClass}`}
                        >
                          {trap.severity}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {trap.category}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 mb-2">{trap.title}</h3>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                        {trap.summary}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
                      {trap.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}