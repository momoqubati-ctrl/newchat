# Chat Mobile Performance Lab

Open the chat with:

```text
?chatperf=1
```

The page adds a small panel named `مختبر أداء الشات`.

## What it measures

- Visual viewport height changes while the keyboard opens and closes.
- Input frame delay for the room composer.
- Input frame delay for private chat composers.
- Count of rendered users and room messages.
- Long tasks reported by the browser when supported.
- Manual snapshots you can capture from the panel.

## Suggested scenarios

1. Room composer:
   - Open the room on a phone.
   - Focus the input.
   - Type 20 to 30 characters quickly.
   - Open and close the keyboard 5 times.
   - Capture a snapshot.

2. Private chat:
   - Open a private chat window.
   - Focus the input.
   - Type and send 5 short messages.
   - Watch whether the message pane jumps after keyboard open or after send.
   - Capture a snapshot.

3. Heavy presence:
   - Test while many members are online.
   - Open the users panel.
   - Focus the room input and type while the members list is visible.
   - Capture a snapshot.

4. Slow network:
   - Use browser throttling such as Slow 3G.
   - Repeat the room and private-chat scenarios.
   - Compare the input delay with and without throttling.

## Browser console helpers

```js
__chatPerfLab.snapshot("manual")
__chatPerfLab.export()
__chatPerfLab.clear()
```

Use the exported JSON when comparing two test runs.
