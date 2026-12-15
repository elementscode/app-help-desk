![Help Desk: Open tickets sorted by priority, with overdue badges, status, assignee and tag on each row.](.github/help-desk.png)

# Help Desk

An open source help desk for a customer support team, with a ticket queue, replies and internal notes, canned replies and a dashboard of response times. Use the help desk as it is, or ask an AI agent such as Claude Code for each change your support team needs.

**[Run the help desk on your machine](https://elements.dev/apps/help-desk)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Ticket queue.** Tickets sort by priority, then by age. Tabs filter the queue to unassigned tickets, the agent's own tickets, and each status.
- **Replies and notes.** An agent replies to the customer or writes an internal note that only the team sees. Each reply goes to the customer by email.
- **Overdue badges.** A ticket that waits past the first reply target for its priority shows an overdue badge in the queue.
- **Canned replies.** An agent saves answers and inserts one into a reply. The customer's first name and the agent's name fill in automatically.
- **Dashboard.** Open tickets by status and priority, tickets solved this week for each agent, and the median first reply time for each priority.
- **Contact form.** A customer writes to support through a public form, opens a ticket and receives a confirmation email with the ticket number.

## Elements

You continue building the help desk with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This help desk is built with these parts of Elements:

- **Live tables.** Tickets and messages change on every open queue and ticket page when an agent updates them.
- **Channels.** A ticket page shows which agents are viewing it and who is typing a reply.
- **Sign-in and sessions.** Admin and agent accounts, and the invite link that lets a new agent set a password.
- **Jobs.** A background job emails each agent reply to the customer.
- **Email.** The ticket confirmation, the reply to the customer and the invite to a new agent.
- **RPC functions.** The browser calls server functions directly, such as the function that lists who is viewing a ticket.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
