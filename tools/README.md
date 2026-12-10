# Key to QR

One HTML file that turns an API key into a QR code. Nothing is uploaded or stored; it runs entirely in the page.

## Run it

**Laptop:** double-click `qr-key.html` (opens in your browser). Works offline.

**iPhone/iPad:** host `qr-key.html` at a web address and open that in Safari. Opening the file from the Files app uses a preview that does not run scripts, so no QR code appears.

## Use it

- **One key:** paste it in the box. The QR code appears with the key printed underneath so you can compare it with what your phone scans.
- **Many keys:** paste a whole CSV into the box (or click **Load CSV…** on a laptop). The columns can be in any order, for example `index, Student, key_name, secret_key`. Two boxes appear above the code: **Name shown above each code** and **API key**. The page fills them in with its best guess; check them, and change either one if it guessed wrong (for example, pick `key_name` to show anonymised names instead of real ones). Use the arrow buttons (or left/right arrow keys on a laptop) to step through the keys one at a time.
- **Check the paste:** the green line under the box shows how many keys were read and the last one. Make sure it matches the last row you copied. If the API key column holds things that are not keys (OpenRouter keys start with `sk-`), an orange warning says so: pick the right column.

Try it with `test-keys.csv` (20 dummy keys, none are real).

## Keep real keys out of git

`.gitignore` blocks every `.csv` except `test-keys.csv`. Keep real key files outside this repository.

## Technical notes (optional)

- QR encoding: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4 (MIT), inlined in the HTML; its license header is kept in the file.
- Error correction level M. A key too long for one QR code shows an error instead of a code.
- Pasted text with more than one line is read as a CSV; a single line is read as one key. Comma, semicolon and tab separators are detected automatically.
- How it guesses: a header row is a first row with no key in it. The key column is the one with the most key-like cells (starting `sk-`, or 24+ characters with no spaces); failing that, a column titled secret, token or api key; failing that, the third column. The name column is one titled Student, then one with name, label, alias or team in its title, then the first column of words. Your choice is kept while the header row stays the same, and reset by **Clear** or a file with a different header.
- Tests: `node tools/qr-key.test.js` (from the repo root).
