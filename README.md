# Advanced Password Strength Checker

A local-only password strength analyzer with a terminal mode and a
browser-based web UI. The project is designed to run with the Python
standard library and plain HTML, CSS, and JavaScript.

## Features

-   **Length checks** --- evaluates 8+, 12+, and 16+ character
    thresholds.
-   **Character diversity** --- checks for lowercase letters, uppercase
    letters, digits, and special characters.
-   **Pattern detection** --- flags repeated characters (such as `aaa`)
    and common sequences (such as `abc`, `123`, and `qwerty`).
-   **Common-password detection** --- flags known weak choices such as
    `password`, `123456`, and `admin`.
-   **Entropy estimate** --- reports a theoretical estimate in bits
    based on password length and the character classes present.
-   **Crack-time estimate** --- provides a rough estimate using a
    configurable guess rate.
-   **0--100 score** --- displays a color-coded strength bar.
-   **Actionable tips** --- identifies weaknesses and suggests
    improvements.
-   **Show/hide toggle** --- lets the user reveal or conceal the
    password in the web UI.
-   **Two modes** --- interactive terminal checker and local web UI.
-   **Local processing** --- password analysis is intended to happen on
    the user's device, without network calls or telemetry.

> **Important:** These are heuristic checks, not a guarantee that a
> password is secure. The README describes the intended behavior; verify
> each item against the actual source code before claiming it is
> implemented.

## Project Structure

``` text
password_checker/
├── main.py          # Entry point — terminal mode and local web server
├── index.html       # Web UI markup
├── style.css        # Dark-themed styling
├── script.js        # Analysis and rendering logic
└── README.md        # Project documentation
```

## Quick Start

### Prerequisites

-   Python 3.8 or later
-   A modern web browser
-   No third-party Python packages required

### Run

``` bash
python main.py
```

The program should display a menu similar to:

``` text
1) Terminal checker
2) Web checker
Choose [1/2]:
```

-   Choose `1` to start the interactive terminal checker.
-   Choose `2` to start the local web server and open
    `http://127.0.0.1:8765/index.html`.

On Windows, use `py main.py` if `python` is not available on your PATH.

Stop the local server with `Ctrl + C`.

## Terminal Mode

Example output:

``` text
=== Password Strength Checker (Terminal) ===
Enter a password: [input hidden]

Strength: Strong
```

The exact score, label, and tips depend on the implementation and the
password entered. Avoid using a real account password for demonstrations
or screenshots.

## Web Mode

  -----------------------------------------------------------------------
  Section                             Purpose
  ----------------------------------- -----------------------------------
  Input                               Password field with a show/hide
                                      toggle

  Strength bar                        Color-coded 0--100 progress
                                      indicator

  Badge and score                     Strength label and numeric score

  Criteria                            Pass/fail results for the
                                      implemented checks

  Analysis details                    Length, estimated entropy,
                                      character variety, estimated crack
                                      time, and detected patterns

  Tips                                Suggestions based on detected
                                      weaknesses
  -----------------------------------------------------------------------

The exact number of criteria displayed should match the checks
implemented in `script.js`.

## Scoring

The scoring model described for this project uses the following point
values.

### Base points (maximum 70)

  Rule                          Points
  --------------------------- --------
  Length ≥ 8                       +10
  Length ≥ 12                      +10
  Length ≥ 16                       +5
  Lowercase letter present         +10
  Uppercase letter present         +10
  Digit present                    +10
  Special character present        +15
  **Maximum base points**       **70**

### Bonuses (maximum 32)

  Rule                                                             Points
  ----------------------------------------------------------- -----------
  Character variety --- 3 points per class, up to 4 classes     Up to +12
  Entropy bonus --- entropy divided by 4, capped                Up to +20
  **Maximum bonuses**                                              **32**

### Penalties

  Rule                                                 Points
  -------------------------------------------------- --------
  Repeated-character pattern (for example, `aaa`)         −10
  Sequential pattern (for example, `abc` or `123`)        −10
  Common password or detected common word                 −25
  Length below 8                                          −10

The theoretical maximum before clamping is **102 points** (70 base + 32
bonuses). The final score is clamped to the **0--100** range. Penalties
can reduce the score, but the final result should never be below 0 or
above 100.

### Strength labels

      Score Label
  --------- -----------
      0--29 Weak
     30--54 Medium
     55--79 Strong
    80--100 Excellent

These scores are a project-specific heuristic. They are not a
standardized security rating and should not be treated as proof that a
password is safe.

## Entropy and Crack-Time Estimates

A common theoretical entropy estimate is:

``` text
entropy_bits = password_length × log2(character_pool_size)
```

The described character-pool calculation adds the size of each character
class detected:

-   `+26` for lowercase letters
-   `+26` for uppercase letters
-   `+10` for digits
-   `+32` for special characters

This calculation assumes every character is selected independently and
uniformly from the full pool. Human-created passwords rarely meet that
assumption. Predictable words, dates, substitutions, keyboard patterns,
and reused passwords can make real passwords much easier to guess than
this estimate suggests.

If the configured guess rate is 10 billion guesses per second, a simple
full-search estimate is:

``` text
worst_case_seconds = 2^entropy_bits / 10^10
```

An average search might take roughly half the full-search time under the
same idealized assumptions. Neither figure predicts real-world cracking
time. Attack speed varies dramatically with the password-hashing
algorithm, hardware, attacker strategy, and whether the password appears
in a breach or guessing list.

### Illustrative entropy examples

The following values are theoretical estimates from the character-pool
formula, not measured security guarantees:

  Password example      Assumed pool   Approximate entropy
  ------------------- -------------- ---------------------
  `password`                      26               38 bits
  `P@ssw0rd`                      94               52 bits
  `MyP@ssw0rd!2024`               94               98 bits

These examples are intentionally predictable strings. Their theoretical
entropy must not be interpreted as their actual resistance to guessing;
common-password and pattern checks may identify weaknesses that the
simple formula misses.

## Example Checks

Use fictional examples only. Exact scores depend on the scoring and
pattern-detection implementation.

  Example             Likely concern
  ------------------- -----------------------------------------------
  `123456`            Very short, sequential, and commonly used
  `password`          Common password and lowercase-only
  `Password1`         Predictable word with a simple digit suffix
  `P@ssw0rd!`         Predictable substitution of a common word
  `Tr0ub4dor&3!xK9`   More varied, but still not necessarily random

Do not publish real passwords in documentation, screenshots, issue
reports, or source control.

## Customization

### Add common passwords

If the project uses a `common` array in `script.js`, add entries there:

``` javascript
const common = ["password", "123456", "qwerty" /* add more entries */];
```

### Change the port

If `main.py` defines a `PORT` constant, change it there:

``` python
PORT = 8765
```

### Adjust scoring

Change the point values in the `analyze()` function in `script.js`. Keep
the documented maximums, penalties, and strength thresholds synchronized
with the actual implementation.

### Change the crack-time assumption

If `script.js` uses `1e10` as the guesses-per-second assumption in
`crackTime()`, change that value to use a different illustrative rate.
Clearly label the rate as an assumption; it is not a universal cracking
speed.

## Troubleshooting

  ------------------------------------------------------------------------
  Problem                             Possible solution
  ----------------------------------- ------------------------------------
  `python` is not recognized          Try `py main.py` on Windows or
                                      `python3 main.py` on macOS/Linux

  Port is already in use              Change `PORT` in `main.py`, then
                                      restart the program

  Browser does not open automatically Open
                                      `http://127.0.0.1:8765/index.html`
                                      manually

  Page looks unstyled                 Confirm `style.css` is in the
                                      expected location and check the
                                      browser console

  Checks do not update                Check the browser console for
                                      JavaScript errors and confirm
                                      `script.js` is loaded

  Web server cannot find a file       Confirm the server serves files from
                                      the project directory and that
                                      filenames match
  ------------------------------------------------------------------------

## Security and Privacy Notes

-   Keep the application bound to `127.0.0.1` if it is intended to be
    local-only. Do not expose the server to a public network without
    reviewing the server implementation.
-   Do not log, save, transmit, or include entered passwords in error
    messages.
-   Do not use real passwords in tests, screenshots, demonstrations, or
    issue reports.
-   A local-only design reduces network exposure, but it does not
    protect a device that is already compromised.
-   Entropy and crack-time values are rough educational estimates, not
    guarantees.
-   Use a unique password for every account, store passwords in a
    reputable password manager, and enable multi-factor authentication
    where available.

## Contributing

1.  Fork the repository.
2.  Create a branch: `git checkout -b feature/amazing`.
3.  Commit your changes: `git commit -m "Add amazing feature"`.
4.  Push the branch: `git push origin feature/amazing`.
5.  Open a pull request.

Possible future improvements:

-   Have I Been Pwned integration using its k-anonymity range-query
    model
-   Cryptographically secure password generator
-   More robust, zxcvbn-style password estimation
-   JSON or PDF report export
-   Multi-language support

Any breach-check integration should be optional and clearly disclose
that it makes a network request. That would change the project from
strictly offline operation when the feature is used.

## License

MIT. See the repository's `LICENSE` file for the full license text. Add
a license file to the repository if one does not already exist.

## Disclaimer

This project is intended for educational and self-assessment purposes
only. It does not guarantee password security and is not a substitute
for a password manager, secure authentication design, or professional
security review.

Use a unique password for each account, prefer long randomly generated
passwords, use a password manager, and enable multi-factor
authentication.

------------------------------------------------------------------------

Made for better password hygiene.
