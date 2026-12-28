# Office Canteen

Employees choose dishes and create an order card on their phone. They show the card to the store manager, who handles preparation, payment and pickup. The page keeps quantities and the customer's name until it is refreshed or closed. Each card gets a new browser-generated reference, so two devices could theoretically generate the same reference.

## Run locally

Open `index.html` in a modern browser. Keep `app.js` and `style.css` alongside it. The site runs directly from those files.

## Edit the store name and prices

In `app.js`, replace the `storeName` placeholder with your canteen's name. To update a menu price, edit the dish's numeric `price` in rupees. Set it to `null` to hide that dish's price. The summary and card show a total when every selected dish has a price.

## Deploy to Render

Connect the site's repository as a [Render Static Site](https://render.com/docs/static-sites). Use the repository root (`.`) as the Publish Directory if it contains `index.html`. The files require no build step. Leave the Build Command blank, or use `true` if the dashboard requires a command. Use the deployed HTTPS address for the canteen's QR code.
