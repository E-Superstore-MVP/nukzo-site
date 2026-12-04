/**
 * Copy for the legal and about pages, rendered by
 * [`LegalPage.jsx`](./LegalPage.jsx).
 *
 * Every page belongs to one role: `customer` for people shopping with Nukzo,
 * `seller` for shops running Nukzo Seller. The customer app and the seller app
 * collect different things and have different rules, so they get their own pages
 * instead of one document that tries to cover both.
 *
 * Keep this in step with what the apps actually do: paying the shop at the
 * counter, the pickup code, guest browsing, the three languages, the shop's
 * payout account, and the support inbox and numbers in `site.config.js`.
 */

export const legalPages = {
  /* -------------------------------------------------------- customer side */

  "/customer/about": {
    path: "/customer/about",
    role: "customer",
    kind: "about",
    eyebrow: "About",
    title: "About Nukzo",
    summary:
      "Why Nukzo exists, how a pickup works from your side, and what using it costs you.",
    intro:
      "Nukzo is a neighbourhood marketplace. You find a shop near you, pre-book what you need, and collect it at the counter with a pickup code. This page explains the idea and how the customer app fits into it.",
    sections: [
      {
        id: "the-idea",
        heading: "1. The idea",
        paragraphs: [
          "Every neighbourhood already has good shops. The slow part is the trip: queueing, finding out at the counter that something is out of stock, or going back later for one item.",
          "Nukzo puts the shelf on your phone. You see what a shop has in stock, at the price the shop has set, and reserve it for a pickup slot that suits you. The shop keeps it aside; you pay and collect in person.",
        ],
      },
      {
        id: "how-it-works",
        heading: "2. How a pickup works",
        items: [
          "**Find a shop.** Home, Aisles and Nearby show the shops and products closest to you, with distance, business hours and live stock.",
          "**Fill one cart.** Add items from one shop or several. Prices shown are the shop's prices.",
          "**Pick a slot.** Choose a pickup time, confirm the name and mobile number to use at the counter, and add a note for the shopkeeper if it helps.",
          "**Show the code.** You get a booking reference and a six-digit pickup code. The shop verifies it, you pay at the counter, and the booking is complete.",
        ],
      },
      {
        id: "cost",
        heading: "3. What it costs",
        paragraphs: [
          "Making, changing or cancelling a pre-booking costs you nothing. Nukzo does not take payment for goods in the app, so you settle with the shop when you collect.",
          "Because nothing is charged online, Nukzo never asks you for a card number, UPI ID, CVV or bank details. If anyone asks you to pay online for a Nukzo booking, treat it as fraud and report it to us.",
        ],
      },
      {
        id: "the-app",
        heading: "4. What the customer app does",
        items: [
          "Home feed, product aisles, nearby shops and search.",
          "Product pages with live stock, prices and shop details.",
          "One cart across shops, pickup slots and pickup codes.",
          "Bookings with status, cancellations and notifications.",
          "Saved addresses, your profile, and support.",
        ],
      },
      {
        id: "the-shop-side",
        heading: "5. The shop side",
        paragraphs: [
          "Shops use a separate app, Nukzo Seller, to list products, keep stock up to date and handle bookings. A customer never lands in shop-owner screens, and a shopkeeper never has to look at a checkout flow.",
          "Shops are independent businesses. The sale is between you and the shop; Nukzo provides the app, the booking record and the pickup code.",
        ],
      },
      {
        id: "languages",
        heading: "6. Languages and platforms",
        paragraphs: [
          "Nukzo is available in English, Hindi and Gujarati, and you can switch language at any time from the sign-in screen or Settings. The language you pick is also used for sign-in messages and support replies.",
          "The customer app ships on Android today and on iOS as it is released. The same account works on both.",
        ],
      },
      {
        id: "contact",
        heading: "7. Getting in touch",
        paragraphs: [
          "Questions about the app, a booking, or a shop that looks wrong: write to us with the booking reference if you have one. The Privacy Policy and Terms & Conditions for customers are linked at the bottom of every page.",
        ],
      },
    ],
    contactNote:
      "Questions about Nukzo, or about a booking you placed: write to us and include the mobile number you sign in with.",
  },

  "/customer/terms": {
    path: "/customer/terms",
    role: "customer",
    kind: "terms",
    eyebrow: "Legal",
    title: "Customer Terms & Conditions",
    summary:
      "The rules for using Nukzo as a customer: pre-booking from local shops, paying at the counter, pickup codes and cancellations.",
    intro:
      "These terms are an agreement between you and Nukzo for the Nukzo customer app and this website. By creating an account or placing a booking you accept them. If you do not accept them, please do not use the service.",
    sections: [
      {
        id: "account",
        heading: "1. Your account",
        items: [
          "You must be 18 or older and able to enter into a contract to use Nukzo.",
          "You sign in with a mobile number and a one-time code. Use a number that is yours, give a name that is accurate, and keep the code to yourself.",
          "One account per person. You are responsible for what happens on your account, and for the bookings you place.",
          "Tell us straight away if you think someone else has access to your number or your account.",
        ],
      },
      {
        id: "marketplace",
        heading: "2. Nukzo is a marketplace, not the shop",
        paragraphs: [
          "Nukzo helps you find shops near you, pre-book items and collect them at the counter. The sale itself is between you and the shopkeeper, and the shop is responsible for the goods, their quality, their price and their licences.",
          "Nukzo is not the seller, does not hold the stock, does not deliver, and does not handle payment for the goods. We provide the app, the booking record and the pickup code.",
        ],
      },
      {
        id: "bookings",
        heading: "3. Bookings, pickup slots and pickup codes",
        items: [
          "A booking is a request to keep items aside for a pickup slot. It is confirmed when the shop accepts it and the app shows a booking reference.",
          "Stock, prices and business hours come from the shop and can change. If an item is no longer available, the shop may adjust or decline the booking and will tell you through the app.",
          "Arrive within your pickup slot. Your pickup code is issued for that booking only, is shown in the app and in the booking details, and is verified by the shop at handover. Do not share or screenshot it around.",
          "A booking that is not collected within its slot may be cancelled by the shop.",
        ],
      },
      {
        id: "prices",
        heading: "4. Prices and payment",
        paragraphs: [
          "Prices are set by the shop and shown in the app before you confirm. You pay the shop at the counter when you collect, so what you see in the booking is what you pay for the items you collect.",
          "Pre-booking costs you nothing. Nothing is charged in the app, there is no fee for making or cancelling a booking, and you are never asked for your card, UPI or bank details. If anyone asks you to pay online for a booking, treat it as fraud and tell us.",
        ],
      },
      {
        id: "cancellations",
        heading: "5. Cancellations",
        items: [
          "You can cancel from the booking details in the app before the shop marks the order ready. Cancelling is free, and the shop sees the change straight away.",
          "Once a shop has marked an order ready, the items have been set aside for you and cancellation may no longer be possible; the shop will tell you what it can do.",
          "If you do not collect a booking, the shop may cancel it. Repeatedly booking items you do not collect may lead us to suspend your account under section 6.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "6. Acceptable use",
        items: [
          "Do not place bookings you do not intend to collect, or book stock in bulk to resell it.",
          "Do not attempt to break, overload, reverse engineer or scrape the app or our servers.",
          "Do not use another person's account, or a number that is not yours.",
          "Do not use Nukzo for anything unlawful, or to harass a shopkeeper or another customer.",
          "We may suspend or close an account that breaks these terms, and we will tell you why unless the law prevents us from doing so.",
        ],
      },
      {
        id: "content",
        heading: "7. Content and intellectual property",
        paragraphs: [
          "The Nukzo name, the pin mark, the app and this website belong to us or our licensors. Shop names, photographs, product details and prices belong to the shops that publish them.",
          "You may use the app for your own shopping. You may not copy, resell or redistribute the app or its content without our written permission.",
        ],
      },
      {
        id: "availability",
        heading: "8. Availability and changes",
        paragraphs: [
          "The service is provided as it is and as available. Shops open and close, stock runs out, and we occasionally take the service down for maintenance, so we cannot promise that every shop is always reachable or that a booking will always be accepted.",
          "We may add, change or withdraw a feature. If we change these terms we will update this page, and for a material change we will tell you in the app before it takes effect.",
        ],
      },
      {
        id: "liability",
        heading: "9. Disclaimers and liability",
        paragraphs: [
          "To the extent the law allows, Nukzo is not liable for the goods a shop sells, for a shop's failure to honour a booking, or for indirect losses such as lost profit or lost opportunity. Our responsibility for a booking is limited to keeping its record accurate and letting you cancel it before the shop marks it ready.",
          "Nothing in these terms limits a right you have as a consumer under Indian law, or our liability for fraud, death or personal injury caused by our negligence.",
        ],
      },
      {
        id: "law",
        heading: "10. Governing law and contact",
        paragraphs: [
          "These terms are governed by the laws of India, and the courts of Ahmedabad, Gujarat have jurisdiction over any dispute. We will always try to sort a problem out with you directly first.",
        ],
      },
    ],
    contactNote:
      "Questions about these terms, or about a booking or a cancellation: write to us with the booking reference (for example NK-4821) and the shop name.",
  },

  "/customer/privacy": {
    path: "/customer/privacy",
    role: "customer",
    kind: "privacy",
    eyebrow: "Legal",
    title: "Customer Privacy Policy",
    summary:
      "What Nukzo collects when you browse shops and pre-book a pickup, how the shop you book with sees it, and how to get your data removed.",
    intro:
      "This policy explains how Nukzo handles personal information in the Nukzo customer app and on this website. Shops run a separate app with its own policy, because a shop's data is different from yours.",
    sections: [
      {
        id: "who-we-are",
        heading: "1. Who we are",
        paragraphs: [
          "Nukzo is a neighbourhood marketplace. Shops list what they have in stock, customers pre-book it, and the order is collected in person at the counter with a pickup code.",
          "For the purposes of India's Digital Personal Data Protection Act, 2023, Nukzo is the data fiduciary for the information described below. Shopkeepers are separate businesses: they receive the details of a booking made with them, and they are responsible for how they handle it in their own shop.",
        ],
      },
      {
        id: "what-we-collect",
        heading: "2. What we collect",
        paragraphs: ["We only collect what the customer app needs to work. In detail:"],
        items: [
          "**Account.** Your mobile number, the one-time code you enter to sign in, the name you give us, and the language you pick. We do not ask for an email address or a password.",
          "**Location.** Your approximate or precise location, but only after the operating system asks and you allow it. It is used to show shops near you and to sort them by distance.",
          "**Bookings.** The shop, the items and quantities, the pickup slot, the name and mobile number to use at the counter, and any note you add for the shopkeeper.",
          "**Device and diagnostics.** App version, device model and operating system, a push-notification token, and crash or error logs.",
          "**Support.** The messages you send us and the booking reference you mention, so we can answer.",
        ],
      },
      {
        id: "guest",
        heading: "3. Browsing without an account",
        paragraphs: [
          "You can browse without signing in. In guest mode we still use your location (if you allow it) to show nearby shops, and we log basic app diagnostics. We do not create a booking for you and we do not keep a shopping history against you until you sign in.",
        ],
      },
      {
        id: "how-we-use-it",
        heading: "4. How we use it",
        items: [
          "To show shops and products near you with live stock, prices and business hours.",
          "To place, confirm and complete a pre-booking, and to generate the pickup code.",
          "To send notifications about your booking: confirmed, ready for pickup, cancelled or expired.",
          "To keep the service working and safe: fixing crashes, preventing misuse and fraud, and meeting our legal and tax obligations.",
          "To answer you when you contact support.",
        ],
      },
      {
        id: "what-shops-see",
        heading: "5. What the shop you book with can see",
        paragraphs: [
          "When you place a booking, the shopkeeper receives only what is needed to prepare and hand over your order:",
        ],
        items: [
          "The items and quantities you ordered, and your pickup slot.",
          "The name and mobile number you chose to give for the pickup, and your note if you wrote one.",
          "That the booking is awaiting pickup.",
        ],
        paragraphsAfter: [
          "A shopkeeper does not receive your saved addresses, your location history, your other bookings with other shops, or any payment credential. Shops are asked to use a booking's contact details only to handle that booking.",
        ],
      },
      {
        id: "payments",
        heading: "6. Payments",
        paragraphs: [
          "Nukzo does not take payment for goods in the app. You pay the shop at the counter when you collect your order, and the shop is responsible for that payment and for any receipt it gives you.",
          "Because nothing is charged in the customer app, Nukzo never asks you for your card number, UPI ID, CVV or bank details, and we do not store them. If anyone asks you to pay online for a Nukzo booking, treat it as fraud and tell us.",
        ],
      },
      {
        id: "sharing",
        heading: "7. Who we share it with",
        paragraphs: [
          "We do not sell your personal information, and we do not share it for advertising. We share it only with:",
        ],
        items: [
          "**The shop you book with**, limited to what is described in section 5.",
          "**Hosting, push-notification and crash-reporting providers** that run the service on our behalf and are bound to use the data only for us.",
          "**Authorities**, where a law, court order or lawful request requires it, or where it is necessary to protect someone's safety or our legal rights.",
        ],
      },
      {
        id: "location",
        heading: "8. Location controls",
        paragraphs: [
          "Location is optional. If you turn it off, Nearby can no longer sort shops by distance, but you can still search by area and use the rest of the app. You can change or withdraw the permission at any time in Android settings (Apps → Nukzo → Permissions → Location) or in iOS Settings → Nukzo.",
        ],
      },
      {
        id: "retention",
        heading: "9. How long we keep it, and deleting your account",
        paragraphs: [
          "Account details are kept while your account is open. Booking and pickup records are kept for as long as tax, accounting and consumer-protection rules require us to keep them, and longer only where a dispute or legal claim is open.",
          "To delete your account, write to us from the mobile number registered with Nukzo at the support address below. We will verify the request with a one-time code and then delete or anonymise your account, saved addresses and preferences. Records we are required to keep (for example, completed bookings) are retained but no longer linked to an active account. You can also ask us to correct or give you a copy of your information the same way.",
        ],
      },
      {
        id: "security",
        heading: "10. Security",
        paragraphs: [
          "Traffic between the app and our servers is encrypted in transit, and access to production data is limited to the people who need it to run support and the service. No system is perfectly secure, so please treat your one-time sign-in code the way you would treat a password and never share it. Nukzo will never ask you for an OTP, or for a payment to a personal account.",
        ],
      },
      {
        id: "children",
        heading: "11. Children",
        paragraphs: [
          "Nukzo is for people aged 18 and over. We do not knowingly collect information from children. If you believe a minor has created an account, contact us and we will remove it.",
        ],
      },
      {
        id: "changes",
        heading: "12. Changes and contact",
        paragraphs: [
          "If we change how the service handles personal information we will update this page, and for a material change we will tell you in the app before it takes effect.",
        ],
      },
    ],
    contactNote:
      "Questions about this policy, or a request to access, correct or delete your information: write to us and include the mobile number you sign in with.",
  },

  /* ---------------------------------------------------------- seller side */

  "/seller/about": {
    path: "/seller/about",
    role: "seller",
    kind: "about",
    eyebrow: "About",
    title: "About Nukzo Seller",
    summary:
      "What the Nukzo Seller app does: putting a shop online, running products and stock, and handing over bookings at the counter.",
    intro:
      "Nukzo Seller is the app shopkeepers use. It is a separate install from the customer app, so your shop tools are never mixed with a shopper's cart. This page explains what it does and how a shop starts on Nukzo.",
    sections: [
      {
        id: "the-idea",
        heading: "1. What Nukzo Seller is",
        paragraphs: [
          "Customers browse your shelf on their phone and pre-book what they need. Your counter keeps the goods, takes the payment and hands the order over with a pickup code.",
          "The seller app is where you keep that shelf accurate: products, photos, prices, stock and the hours you are open. Everything a customer sees about your shop comes from here.",
        ],
      },
      {
        id: "get-live",
        heading: "2. Getting your shop live",
        items: [
          "**Add the shop.** Name, category, address pinned on the map, business hours and the contact number customers can use.",
          "**Add photos.** A profile image and a cover image; the profile image is also what prints on a bill.",
          "**Add products.** Photos, names, prices, units, categories and stock levels.",
          "**Set your payout details.** A bank account with IFSC, or a UPI ID, so that any amount we owe you can be sent.",
          "**Go live.** When your shop is approved, customers nearby can find it, and bookings start arriving.",
        ],
      },
      {
        id: "what-you-run",
        heading: "3. What you run from the app",
        items: [
          "Dashboard with new, accepted, ready and completed bookings.",
          "Products and categories, with photos, pricing and stock.",
          "Stock updates and low-stock alerts.",
          "Bookings: accept, reject, mark ready and complete with the customer's pickup code.",
          "Bills: preview and print a pickup bill on your printer.",
          "Shop QR code and a shareable link, plus a customer preview of your shop.",
          "Payout status, shop profile and help and support.",
        ],
      },
      {
        id: "bookings",
        heading: "4. How bookings reach you",
        paragraphs: [
          "A booking arrives with the items and quantities, the pickup slot, the name and mobile number the customer chose to give, and any note they added. You accept it, keep the items aside, and mark it ready when it is packed.",
          "At handover the customer reads out a six-digit pickup code and you verify it in the booking. That closes the booking, and the customer pays you at the counter for the goods.",
        ],
      },
      {
        id: "money",
        heading: "5. Money and payouts",
        paragraphs: [
          "Nukzo does not take payment for goods. The customer pays you at the counter, and you are responsible for that payment and for any receipt you give.",
          "Any amount Nukzo owes you shows up as a payout in the app. Keep your bank account or UPI ID up to date, because a payout stays scheduled until there is somewhere to send it.",
        ],
      },
      {
        id: "languages",
        heading: "6. Languages and platforms",
        paragraphs: [
          "Nukzo Seller is available in English, Hindi and Gujarati, and you can switch language at any time. The language you pick is used for your notifications and support replies.",
          "The seller app ships on Android today and on iOS as it is released.",
        ],
      },
      {
        id: "contact",
        heading: "7. Getting help",
        paragraphs: [
          "Help and support inside the app has answers for bookings, products, stock and shop approval, and it lists the support inbox and numbers. The Shop Privacy Policy and Shop Terms & Conditions are linked at the bottom of every page.",
        ],
      },
    ],
    contactNote:
      "Questions about Nukzo Seller, or about your shop listing: write to us and include the mobile number your shop signs in with.",
  },

  "/seller/terms": {
    path: "/seller/terms",
    role: "seller",
    kind: "terms",
    eyebrow: "Legal",
    title: "Shop Terms & Conditions",
    summary:
      "The rules for listing a shop on Nukzo: accurate shelf and hours, honouring bookings, handover with a pickup code, payout details and suspension.",
    intro:
      "These terms are an agreement between you, the shop, and Nukzo for the Nukzo Seller app and this website. By creating a shop or accepting a booking you accept them. Customers agree to separate customer terms.",
    sections: [
      {
        id: "account",
        heading: "1. Your seller account",
        items: [
          "You must be 18 or older, able to enter into a contract, and authorised to act for the shop you list.",
          "You sign in with a mobile number and a one-time code. One account per shop; keep the number and the code to yourself.",
          "You are responsible for everything done through your account, including products, prices, stock and booking decisions.",
          "Tell us straight away if you think someone else has access to your account or your shop listing.",
        ],
      },
      {
        id: "marketplace",
        heading: "2. Nukzo is a marketplace, not the shop",
        paragraphs: [
          "Nukzo provides the app, the listing and the booking record. The sale is between you and the customer: you are the seller of the goods, responsible for their quality, price, legality and the licences they need.",
          "Nukzo does not hold your stock, does not deliver, and does not take payment for goods on your behalf.",
        ],
      },
      {
        id: "listing",
        heading: "3. Your listing must be accurate",
        items: [
          "Keep the shop name, category, address, business hours and contact number current.",
          "Keep product names, photos, descriptions, units and prices accurate, and show prices inclusive of taxes you must charge.",
          "Keep stock levels up to date. If an item runs out, update the stock or mark the booking accordingly.",
          "Do not list goods you may not lawfully sell, and hold any licence, registration or permit your goods require.",
          "Do not use another shop's photos, names or descriptions without permission.",
        ],
      },
      {
        id: "bookings",
        heading: "4. Bookings and handover",
        items: [
          "Accept or reject a booking promptly. Once you accept it, keep the items aside for the customer's pickup slot.",
          "A booking the app shows as accepted is a commitment to hand the items over at the counter for that slot.",
          "Verify the customer's six-digit pickup code at handover and mark the booking complete. Do not collect the code by message or in advance.",
          "If you cannot honour a booking, reject or cancel it in the app so the customer sees the change, rather than leaving it standing.",
          "Do not mark a booking ready before the items are actually packed and aside.",
        ],
      },
      {
        id: "customer-data",
        heading: "5. Customer details",
        paragraphs: [
          "A booking gives you the customer's name, mobile number, items and note. Use them only to prepare and hand over that booking.",
          "Do not use a customer's number for marketing, do not pass it to anyone else, and do not keep it after the booking is closed beyond what your tax and accounting records need.",
          "Never ask a customer for an OTP, or for a payment to a personal account. Amounts for goods are collected at your counter, not by transfer to an individual.",
        ],
      },
      {
        id: "payouts",
        heading: "6. Payouts",
        paragraphs: [
          "Keep your payout bank account with IFSC or your UPI ID correct and in the shop's name. A payout stays scheduled until there is a valid destination for it.",
          "You are responsible for the accuracy of those details. Tell us at once if a payout destination changes or if you believe a payout was sent in error.",
        ],
      },
      {
        id: "fees",
        heading: "7. Fees and taxes",
        paragraphs: [
          "You set the prices customers see, and you collect payment for the goods at your counter. You are responsible for your own taxes, invoices and receipts for those sales.",
          "Any fee Nukzo charges for the service will be shown to you in the app before it applies, and we will tell you before a new fee takes effect.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "8. Acceptable use",
        items: [
          "Do not list fake, unsafe or expired goods, or stock you do not have.",
          "Do not accept bookings you know you cannot fulfil, or use the platform to book stock from other shops for resale.",
          "Do not attempt to break, overload, reverse engineer or scrape the app or our servers.",
          "Do not create more than one shop account to work around a suspension.",
          "We may suspend or close a shop that breaks these terms, and we will tell you why unless the law prevents us from doing so.",
        ],
      },
      {
        id: "content",
        heading: "9. Content and intellectual property",
        paragraphs: [
          "You keep the rights to your shop's name, photos, product details and prices, and you give us permission to show them in the app and on this website for as long as your shop is listed.",
          "The Nukzo name, the pin mark, the app and this website belong to us or our licensors. You may not copy, resell or redistribute them without our written permission.",
        ],
      },
      {
        id: "availability",
        heading: "10. Availability and changes",
        paragraphs: [
          "The service is provided as it is and as available. We occasionally take it down for maintenance, so we cannot promise that a booking will always reach you in real time.",
          "We may add, change or withdraw a feature. If we change these terms we will update this page, and for a material change we will tell you in the app before it takes effect.",
        ],
      },
      {
        id: "liability",
        heading: "11. Disclaimers and liability",
        paragraphs: [
          "To the extent the law allows, Nukzo is not liable for the goods you sell, for a customer who does not collect a booking, or for indirect losses such as lost profit or lost opportunity. Our responsibility for a booking is limited to keeping its record accurate.",
          "You are responsible for claims that arise from your goods, your prices or your handling of a booking. Nothing in these terms limits liability for fraud, death or personal injury caused by negligence.",
        ],
      },
      {
        id: "law",
        heading: "12. Governing law and contact",
        paragraphs: [
          "These terms are governed by the laws of India, and the courts of Ahmedabad, Gujarat have jurisdiction over any dispute. We will always try to sort a problem out with you directly first.",
        ],
      },
    ],
    contactNote:
      "Questions about these terms, a payout or a suspension: write to us with the shop name and the mobile number your shop signs in with.",
  },

  "/seller/privacy": {
    path: "/seller/privacy",
    role: "seller",
    kind: "privacy",
    eyebrow: "Legal",
    title: "Shop Privacy Policy",
    summary:
      "What Nukzo Seller collects from a shop — listing, bookings and payout details — who sees it, and how to get it removed.",
    intro:
      "This policy explains how Nukzo handles information in the Nukzo Seller app and on this website. Customers have their own privacy policy, because a shop's data (including where money is sent) is different from a shopper's.",
    sections: [
      {
        id: "who-we-are",
        heading: "1. Who we are",
        paragraphs: [
          "Nukzo is a neighbourhood marketplace. Shops list what they have in stock and customers pre-book it for pickup at the counter.",
          "For the purposes of India's Digital Personal Data Protection Act, 2023, Nukzo is the data fiduciary for the shop information described below. Your shop is a separate business and is itself responsible for the customer details it receives with a booking.",
        ],
      },
      {
        id: "what-we-collect",
        heading: "2. What we collect from your shop",
        paragraphs: ["We collect what the seller app needs to list your shop and pay you. In detail:"],
        items: [
          "**Shop and account.** Your mobile number, the one-time code you enter to sign in, the shop name, category, address pinned on the map, business hours, contact number, and the profile and cover images you upload.",
          "**Catalogue.** Product names, photos, descriptions, units, categories, prices and stock levels.",
          "**Bookings.** The bookings you accept or reject, the pickup slots, the pickup codes you verify, and the bills you print.",
          "**Payout details.** The account holder name, bank account number and IFSC, or the UPI ID, that you give so that any amount we owe you can be sent. This is the only bank or UPI information Nukzo collects.",
          "**Device and diagnostics.** App version, device model and operating system, a push-notification token, and crash or error logs.",
          "**Support.** The messages you send us and the shop or booking reference you mention, so we can answer.",
        ],
      },
      {
        id: "how-we-use-it",
        heading: "3. How we use it",
        items: [
          "To list your shop and products to customers nearby, with live stock, prices and business hours.",
          "To send you bookings, let you accept, reject and complete them, and generate the pickup code check.",
          "To send notifications about bookings, stock and your listing status.",
          "To pay you any amount owed to your shop, and to keep the records tax and accounting rules require.",
          "To keep the service working and safe: fixing crashes, preventing misuse and fraud, and meeting our legal obligations.",
          "To answer you when you contact support.",
        ],
      },
      {
        id: "what-customers-see",
        heading: "4. What customers can see",
        paragraphs: [
          "Everything you publish about your shop is visible to customers browsing Nukzo:",
        ],
        items: [
          "The shop name, photos, category, address, business hours and the contact number you chose to show.",
          "Your product names, photos, descriptions, units, prices and whether an item is in stock.",
        ],
        paragraphsAfter: [
          "Customers never see your sign-in number, your payout bank account, IFSC or UPI ID, your bookings with other customers, or your diagnostics. Pickup codes are shown only for the booking they belong to.",
        ],
      },
      {
        id: "customer-details",
        heading: "5. Customer details you receive",
        paragraphs: [
          "A booking gives you the customer's name, mobile number, items, pickup slot and note. You are a separate business for that information: use it only to prepare and hand over that booking, do not use it for marketing, and do not pass it to anyone else.",
        ],
      },
      {
        id: "payments",
        heading: "6. Payments and payouts",
        paragraphs: [
          "Nukzo does not take payment for goods. Customers pay you at the counter, and you are responsible for that payment and for any receipt you give.",
          "The bank account or UPI ID you give in the seller app is used only to send you amounts Nukzo owes you. Keep it current, because a payout stays scheduled until there is a valid destination.",
        ],
      },
      {
        id: "sharing",
        heading: "7. Who we share it with",
        paragraphs: [
          "We do not sell your shop information, and we do not share it for advertising. We share it only with:",
        ],
        items: [
          "**Customers**, limited to what is published about your shop and the booking they placed, as described in sections 4 and 5.",
          "**Banks and payment providers**, limited to the payout details needed to send you an amount we owe you.",
          "**Hosting, push-notification and crash-reporting providers** that run the service on our behalf and are bound to use the data only for us.",
          "**Authorities**, where a law, court order or lawful request requires it, or where it is necessary to protect someone's safety or our legal rights.",
        ],
      },
      {
        id: "retention",
        heading: "8. How long we keep it, and closing your shop",
        paragraphs: [
          "Shop and catalogue details are kept while your shop is listed. Booking, payout and tax records are kept for as long as tax, accounting and consumer-protection rules require, and longer only where a dispute or legal claim is open.",
          "To close your shop and delete its data, write to us from the mobile number your shop signs in with at the support address below. We will verify the request with a one-time code, remove your listing and products, and delete or anonymise the rest. Records we are required to keep (for example, completed bookings and payouts) are retained but no longer linked to an active shop. You can also ask us to correct or give you a copy of your information the same way.",
        ],
      },
      {
        id: "security",
        heading: "9. Security",
        paragraphs: [
          "Traffic between the app and our servers is encrypted in transit, and access to production data is limited to the people who need it to run support and the service. No system is perfectly secure, so keep your sign-in code to yourself, treat your payout details as sensitive, and tell us at once if you think someone else has access to your shop account.",
        ],
      },
      {
        id: "changes",
        heading: "10. Changes and contact",
        paragraphs: [
          "If we change how the service handles shop information we will update this page, and for a material change we will tell you in the app before it takes effect.",
        ],
      },
    ],
    contactNote:
      "Questions about this policy, or a request to access, correct or delete your shop's information: write to us and include the mobile number your shop signs in with.",
  },
};

/** The earlier single-role URLs still resolve, to the customer pages. */
const legacyPaths = {
  "/privacy": "/customer/privacy",
  "/terms": "/customer/terms",
  "/about": "/customer/about",
};

/** The page for a path, following the legacy aliases; null for anything else. */
export function legalDocFor(path) {
  const key = legacyPaths[path] ?? path;
  return legalPages[key] ?? null;
}
