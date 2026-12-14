# Carrier-promo-calculator

Carrier "free phone" deals are annoying to compare in a spreadsheet once you factor in required plan upgrades, monthly recovery/admin fees, AutoPay card penalties, line caps, and losing bill credits if you leave early. This puts business and consumer plans side by side so you can adjust your line count and see the real total.

I put together a calculator to figure out the actual 24- and 36-month cost of upgrading multiple lines to the iPhone 18 Pro across AT&T, T-Mobile, and Verizon.

## What's covered

- **All 3 major US carriers:** AT&T, T-Mobile, and Verizon (both Business and Consumer plans).
- **Adjustable line counts:** Slide between single-line, family, and small-business setups instead of being stuck with fixed quotes.
- **Trade-in vs. no-trade-in:** Compares carrier trade-in credits against keeping/selling your existing phones on cheaper or no-trade-in promos.
- **24-month vs. 36-month math:** Shows what happens if you leave a 36-month bill-credit promo at month 24.
- **Hidden costs included:** Models Bank vs. Debit vs. Credit Card AutoPay discounts, monthly carrier surcharges, upfront sales tax, and activation fees.
- **Side-by-side pinning:** Pin up to 4 plans to compare line-by-line, plus a per-line trade-in simulator and port-out checklist.

## Stack
- React
- Vite
- Tailwind CSS v4

## Running locally
Requires **Node.js 20.19+** or **22.12+**.

```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
npm run dev
