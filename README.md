# Office Canteen

Employees pick dishes, enter their name, and create an order card to show the store manager. The manager handles preparation, payment, and collection at the canteen. The app has four screens: **Home**, **Menu**, **Your order**, and **My orders**. Created orders and the last name entered are saved in the browser's localStorage on that device only. The app never sends them anywhere.

## Run locally

Use Node.js 22.12 or later. Run `npm install`, then `npm run dev`, and open the address printed by Vite. PowerShell users with script execution disabled can substitute `npm.cmd` for `npm`.

Run `npm run build` to build the production site and `npm run preview` to preview it locally.

## Edit the store or menu

Open [src/config/menu.js](src/config/menu.js). Edit `storeName` to change the name on the site and order card. Each category has an `id`, a `name`, and a short `tagline`. Each dish has an `id`, a `name`, a `price`, a `diet` (`veg`, `egg`, or `non-veg`, which sets the badge and the menu filters), and a short `description`. Keep all dish IDs distinct and enter prices as numbers in rupees, for example `90`. Use `null` when a dish has no listed price. The summary and card show a total only when every selected dish has a price.

## Create and finish an order

On **Menu**, choose **Add** and adjust quantities. Open **Your order**, enter your name, and choose **Create order card**. The browser generates a random reference for each card, and separate cards can theoretically have the same reference.

Show the card to the store manager or take a screenshot. Creating a card clears the current selection and saves the order to **My orders**.

In **My orders**, use **Show card** to reopen an active card and **Collected** to move it to **History**. From **History**, **Order again** copies a past order into **Your order**. The bin button removes an order, with **Undo** available briefly. Clearing the browser's site data deletes saved orders.

## Deploy to Render

1. Open or create a Static Site in Render and connect the repository and branch.
2. Set **Build Command** to `npm install && npm run build`.
3. Set **Publish Directory** to `dist`.
4. Use the deployed HTTPS address for the canteen's QR code.

See the [Render Static Sites documentation](https://render.com/docs/static-sites) for dashboard steps.
