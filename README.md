# Club At The Hyatt — membership landing page

Next.js (App Router) and TypeScript. Content and prices come from the printed CATH membership form.

> Unofficial demo built from the printed membership form. It is not published or endorsed by Hyatt Regency Delhi. Club At The Hyatt and Hyatt are trademarks of their owners.

## Run

Node 20.9 or newer (`.nvmrc` pins 22).

    npm install
    npm run dev      # http://localhost:3600
    npm run check    # format check, lint, type-check and unit tests
    npm run format   # apply Prettier
    npm run build && npm start

## Layout

    src/
      app/            route, root layout, global tokens
      config/         contacts and navigation
      content/        copy and lists: vouchers, plan highlights, rates, restaurants
      domain/         pricing, voucher and application rules (pure, unit tested)
      features/       one folder per page section
      components/     shared layout and UI primitives
      lib/            small helpers

To change a price, edit `src/domain/membership.ts`. To change a voucher, edit `src/content/vouchers.ts`.

## Not built yet

- No database. The form opens WhatsApp or e-mail with the enquiry pre-filled; nothing is stored. Online payment is off until CCAvenue credentials are set (below).
- The passport photo, interests and update preferences are shown on the form but not sent with the enquiry.
- Photos are Pexels stock (5086620, 5086616), not pictures of Hyatt Regency Delhi.

## Deploy

`render.yaml` describes a Render web service (Node 22, free plan). In Render choose New, then Blueprint, and select this repository. `npm start` listens on `$PORT`.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs format check, lint, type-check, tests and a production build on every push to `main` and every pull request.

## Credits

See [CREDITS.md](CREDITS.md) for photo sources and licences.

## Online payment (CCAvenue)

The review dialog has a **Pay** button that opens CCAvenue's iFrame checkout. It is off until the three
merchant credentials in `.env.example` are set. Until then it opens a screen marked **Test mode** that
rehearses the step without asking for any payment details or taking money.

- Use the merchant account of the business that sells the membership (the hotel's own).
- CCAvenue must enable iFrame integration for the account and whitelist the site's domain and server IP.
- The encryption follows the classic integration kit (AES-128-CBC). Compare `src/server/ccavenue.ts` with
  the kit downloaded for your account before going live.
- There is no database: reconcile payments in the CCAvenue dashboard. The plan is sent as `merchant_param`.
