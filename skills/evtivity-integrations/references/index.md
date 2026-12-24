Generated from the page titles and descriptions of https://www.evtivity.com/docs. Do not edit.

# Page index

Every documentation page of this skill, in website menu order. The files are in this directory.

- `session-page.md`: Session Page. Every tab of the session page, the parts of the cost, and the actions you can take.
- `load-management.md`: Load Management. Distribute available power across charging stations within the limits of the site's transformers, panels and circuits, with battery and solar supply and an automatic 10-second control loop.
- `load-management-setup.md`: Set Up Load Management. Create the electrical hierarchy of a site and turn load management on.
- `load-management-stations.md`: Station Priority, Minimum Power and Balancing. Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- `smart-charging.md`: Smart Charging. Create charging profile templates with time-of-day power schedules and push them to multiple stations.
- `smart-charging-templates.md`: Charging Profile Templates. Create a charging profile template, push it to the matching stations and check the result.
- `payment-providers.md`: Payment Providers. How EVtivity takes card payments, how you choose the provider, and what every payment status means.
- `stripe.md`: Stripe. Set up Stripe as the payment provider, from the API keys to live mode.
- `stripe-webhooks.md`: Stripe Webhooks. Create the two Stripe webhook endpoints from EVtivity or by hand, and test them on your machine.
- `stripe-payments.md`: How Payments Work with Stripe. How EVtivity places holds, charges a cost above the hold, handles 3D Secure and refunds with Stripe.
- `stripe-connect.md`: Stripe Connect. Pay out each site to the Stripe account of its site host and keep a platform fee.
- `stripe-wallets.md`: Apple Pay and Google Pay. Register your portal domain in Stripe so guests can pay with Apple Pay and Google Pay.
- `adyen.md`: Adyen. Set up Adyen as the payment provider, from the merchant account to the first live payment.
- `adyen-webhooks.md`: Adyen Webhook. Create the Adyen webhook from EVtivity or by hand, and test it on your machine.
- `adyen-payments.md`: How Payments Work with Adyen. How EVtivity saves cards, handles 3D Secure, and captures and refunds payments that Adyen confirms by webhook.
- `adyen-mobile-app.md`: Adyen in the Mobile App. What your app builds need so drivers can add a card with Adyen and return from 3D Secure.
- `test-payment-provider.md`: Test Payment Provider. The simulated payment provider for development, demos, and automated tests. How to enable it with PAYMENTS_ALLOW_SIMULATED, its test cards, sync and async modes, and how its events reach the webhook pipeline.
- `payment-terminals.md`: Payment Terminals. Card readers at a charger that the CSMS drives through the terminal provider cloud. Providers, settings, pairing, how a driver pays, receipts, refunds, offline alerts and permissions.
- `sim-providers.md`: SIM Providers. Connect the SIM provider of your cellular stations to see their SIM status, data sessions and SIM alerts.
- `hologram.md`: Connect Hologram. Connect your Hologram account to the CSMS and learn which data it delivers.
- `1nce.md`: Connect 1NCE. Connect your 1NCE account to the CSMS and learn which data it delivers.
- `station-signal.md`: Station Signal. The settings that read the cellular signal from a station and report when it is low.
- `bus-depot-systems.md`: Bus Depot Systems. Connect a bus depot management system or ITCS to EVtivity. It sends the charging requests of its buses and gets the charging information of its depots back.
- `bus-depot-setup.md`: Set Up a Bus Depot System. Prepare the depot, create the depot system in the CSMS and give your vendor the connection details.
- `bus-depot-requests.md`: Bus Depot Charging Requests. What a charging request of a bus depot system can hold, how EVtivity plans it and why it refuses one.
- `webhooks.md`: Webhooks and Events. Outgoing webhooks, incoming Stripe and Adyen payment webhooks, SSE real-time streams, and internal pub/sub channels.
- `mcp-server.md`: MCP Server. Connect AI agents to EVtivity over the Model Context Protocol with an API key. Every call runs under the key's permissions and sites. Writes run only when you allow them.
- `mcp-server-tools.md`: MCP Tools and Limits. The tools an MCP client can use, the call limits, the errors and the audit log.
