Generated from https://www.evtivity.com/docs/csms/support-case-create. Do not edit.

# Create a Support Case

Open a support case for a driver and link the charging sessions it is about.

At the end the case is in the Support Cases list, with its own case number.

## Before You Start

- You have the `support:write` permission.

## Open a Case

1. Navigate to **Support Cases** in the sidebar.
2. Click **Create Case**.
3. Select a category and priority, and optionally a driver and an operator under **Assigned To**.
4. Enter a subject and description.
5. Optionally link one or more charging sessions. When a driver is selected, only the sessions of that driver are offered.
6. Click **Create**.

![Support Cases list with the Create Case button](https://www.evtivity.com/screenshots/csms/support-cases-list.png)

The system generates a case number (e.g., CASE-00001) from a PostgreSQL sequence.

Drivers can also create cases from the portal. When a driver clicks **Report Issue** on a session detail page, the session is automatically linked to the new case.

## Next Steps

- [Support Case Page and Statuses](https://www.evtivity.com/docs/csms/support-case-page)
- [Refund a Session from a Support Case](https://www.evtivity.com/docs/csms/support-case-refund)
