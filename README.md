# ui-sdk: focus lands on `<body>` after a dialog opened from another's `onOpenChangeComplete` closes

Dialog B opens from Dialog A's `onOpenChangeComplete(false)`. When B closes, focus goes to `<body>` in `@ui-sdk/react` 0.1.0-beta.25. In 0.1.0-beta.24 it goes back to "Open A".

The whole reproduction is [`src/main.tsx`](src/main.tsx).

[Open in StackBlitz](https://stackblitz.com/github/francobatta/ui-sdk-dialog-focus-repro), or:

```bash
npm install
npm run dev
```

1. Focus "Open A" and press Enter. Focus moves to "In A".
2. Press Escape. A closes, B opens, and focus moves to "In B".
3. Press Escape. B closes.
4. The page prints where focus is 300 ms later: `<body>` on beta.25, "Open A" on beta.24.

To compare with beta.24:

```bash
npm install --save-exact @ui-sdk/core@0.1.0-beta.24 @ui-sdk/react@0.1.0-beta.24
```
