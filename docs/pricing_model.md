AI Agent Pricing & Workload Model
“Hiring a Person” Mental Model
1. Core Philosophy

Our AI agents are sold as people, not as software.

Customers do not buy:

tokens

interactions

model calls

Customers hire an AI agent, similar to hiring an employee.

Internally, costs are driven by token usage.
Externally, pricing is framed in human terms.

2. Concept Mapping (Internal vs External)
Internal Concept	External Framing
Tokens	Workload
Included tokens	Standard monthly capacity
Token overage	Overtime
Token cap	Working hours limit
Usage tracking	Productivity / workload report

Tokens are never exposed to customers.

3. Base Price = Salary

Each AI agent has a base monthly price, framed as a salary.

Example:

“AI Sales Assistant — $650/month”

This includes:

Full availability

A standard workload for that role

Internally:

The base price includes a token allowance

This allowance is sized conservatively based on expected usage

4. Standard Workload (Included Capacity)

Instead of “included tokens”, we communicate:

“This agent includes a standard monthly workload suitable for normal business usage.”

Examples:

“Handles typical customer volume”

“Suitable for standard inbound demand”

Internally:

Standard workload = includedTokens

Calculated from:

expected conversations

average tokens per conversation

safety margin

5. Overtime (Usage Above Normal)

When an agent exceeds its standard workload:

“Overtime may apply, just like with a human employee.”

Key principles:

Overtime is not punitive

Overtime only applies in unusually high usage months

Overtime is transparent and auditable

Internally:

Overtime = tokens consumed above allowance

Charged using a predefined overage rate

6. Optional Working Hour Limits (Caps)

For:

starter plans

trials

cost-controlled tiers

We may define:

“This agent works up to X hours per month.”

When exceeded:

agent pauses

suggests an upgrade

or hands off to a human

Internally:

Working hours = hard token cap

7. What We Never Do

❌ No per-message pricing

❌ No per-interaction pricing

❌ No exposure of token numbers

❌ No AI jargon in billing

People don’t think of employees in terms of “cost per sentence”.

8. Why This Model Works

Matches how companies already think about hiring

Reduces fear of unpredictable AI costs

Protects platform margins

Aligns incentives between client and platform

Scales cleanly across agents, clients, and usage patterns

9. Example Customer-Facing Copy

AI Booking Assistant — $700/month

Includes:

Full-time availability

Handles typical monthly customer demand

Automatically books meetings

Overtime
In months with unusually high activity, a small overtime charge may apply — similar to a human employee working overtime.

10. Internal Reality (Never Exposed)

Behind the scenes:

All workload is tracked via token consumption

Usage is aggregated per agent, per client, per billing period

Billing calculations are deterministic and auditable