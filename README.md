# Meerkat Companion demo

A static site, served by GitHub Pages at https://demo.softwarity.io, that plays
a Meerkat gateway for the Meerkat Companion app: store reviewers and anyone
curious try the app without a gateway of their own.

- `index.html`: the demo's page, with its QR code.
- `meerkat/mobile/pair.html`: where a phone's camera lands when it scans the QR
  code; it hands over to the app.
- `meerkat/mobile/v1/portal` and `shortcut.png`: what the app reads of a
  gateway (its menu, its icon), as static files.
- `app/`: the demo application's pages.

The QR code carries `demo=1`: the app, for this host only, pairs without the
exchange a real gateway does, opens the pages without a session, and shows a
notification itself when a page asks it to (`meerkat://demo-notify`). Nothing
here is a secret.
