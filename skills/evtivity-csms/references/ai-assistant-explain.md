Generated from https://www.evtivity.com/docs/csms/ai-assistant-explain. Do not edit.

# Explain a Record with AI

Open the assistant about one station, session, refused authorization or reservation.

At the end the assistant has explained one record, such as a failed session, and you can ask more about it.

## Before You Start

- You have the `aiAssistant:write` permission.
- The assistant is turned on.
- You can open the record.

## Where the Button Appears

An **Explain** button opens the assistant about one record. It appears on:

- a station that is offline or faulted, in the station header
- a session that failed or faulted
- a refused attempt in the authorize log, on the token, driver, and station pages
- a reservation cancelled because of the station, expired, or with a failed fee, in the reservation header (see [Reservation Insights](https://www.evtivity.com/docs/csms/ai-insights-reservations))

In a table row, such as the authorize log, the button is an icon. When the record has a current [automatic insight](https://www.evtivity.com/docs/csms/ai-insights), the icon is a light bulb.

## Explain a Record

1. Click **Explain**.
2. The panel opens with a context card for the record: the record type and the identifier you know it by, such as **Session CS-0954**. A station, session, or authorization attempt shows the OCPP station ID, a reservation its number, such as **Reservation #12**, and an insight its ID.
3. The message box holds a prepared question, such as "Why did this session fail, and what should I do?". Edit it if you like, then send it. Nothing is sent to the AI provider, and no tokens are used, until you send it.

![Explain with its context card](https://www.evtivity.com/screenshots/csms/ai-explain.png)

**Ask a follow-up** on an insight page or on a support case insight opens the assistant about that insight the same way.

Press Esc or click outside the panel to close it. Esc first stops an answer that is still streaming. A dialog open above the panel, such as a confirmation, takes Esc and clicks first.

## What the Assistant Knows About the Record

The context card stays while the conversation is about the record, also when you open the conversation again from the history. To answer, the assistant reads the record, its events, and its insights with its read tools, under your permissions and site access. **New chat** starts a conversation without the record.

EVtivity checks your access to the record when the conversation starts and before every answer. When you lose access to the record, the conversation keeps its earlier answers but refuses new questions (`AI_CONTEXT_NOT_FOUND`). The same error answers a record that does not exist or that you cannot see.

What the assistant reads about the record goes to the AI provider, with stored credentials removed and card numbers, email addresses, phone numbers, and token ids masked. A change the assistant suggests still needs your confirmation.

## Next Steps

- [Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights)
- [Reservation Insights](https://www.evtivity.com/docs/csms/ai-insights-reservations)
- [Ask the AI Assistant](https://www.evtivity.com/docs/csms/ai-assistant-ask)
