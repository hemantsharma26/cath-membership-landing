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

- No backend. The form opens WhatsApp or e-mail with the enquiry pre-filled; nothing is stored and no payment is taken.
- The passport photo, interests and update preferences are shown on the form but not sent with the enquiry.
- Photos are Pexels stock (5086620, 5086616), not pictures of Hyatt Regency Delhi.

## Deploy

`render.yaml` describes a Render web service (Node 22, free plan). In Render choose New, then Blueprint, and select this repository. `npm start` listens on `$PORT`.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs format check, lint, type-check, tests and a production build on every push to `main` and every pull request.

## Credits

See [CREDITS.md](CREDITS.md) for photo sources and licences.
