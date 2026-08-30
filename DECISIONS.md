# Human Decision Notes

Complete this file yourself after you finish the code and tests.

Do not ask an AI agent to draft this file. Short, plain, imperfect writing is
preferred over polished generic text. We may ask you about any answer here
during review.

## 1. What I changed

Issue #1 – Gray tint does nothing

I checked the token layer order in src/theme/ThemeProvider.tsx. The global tokens were overwriting the semantic gray tint values, so I changed the order so the semantic tokens can override the global gray values. I also added a regression test in src/tokens/brand.test.ts to check that different gray tints produce different emitted values.

Issue #2 – Station cards lost their selected state

In src/components/molecules/molecules.css, I found a typo in the selected border CSS variable: boder instead of border. I corrected the variable name and added transform: translateY(-2px) so the selected card also has the required raised appearance. I added a regression test in src/tokens/css-contract.test.ts.

Issue #3 – Exported JSX will not compile

I checked src/composer/codegen.ts and found that fixtures were being imported using the first fixture's module path. I changed the code to group fixture imports by their actual module source, so fixtures from different files get separate imports. I added a regression test in src/composer/codegen.test.ts.

Issue #4 – Theme settings leak across UI libraries

I changed src/theme/ThemeProvider.tsx so the theme state is loaded again when the library storage key changes. I also added key={library.id} to the ThemeProvider in both src/main.tsx and src/composer/main.tsx so each library gets its own React lifecycle state. I added a test in src/playground/themepanel.test.ts for library-specific theme storage.

## 2. Evidence I used

File or command	--------What I learned
ISSUE.md-------The expected user-visible behavior for all four issues.
TASK.md-------	The required root cause, focused changes, tests, and test-suite audit.
src/theme/ThemeProvider.tsx	--------The token layer order and theme persistence were related to issues #1 and #4.
src/components/molecules/molecules.css	-------The selected StationListCard had a misspelled CSS variable and was missing the selected elevation.
src/composer/codegen.ts---------	Fixture imports were not grouped by their actual source module.
npm run build------	TypeScript and the production build completed successfully.
git diff --check------The final diff had no whitespace errors.

## 3. A suggestion I rejected or narrowed

I first thought about making bigger changes to the whole theme system. But after checking ThemeProvider, the storage keys, and the task instructions, I understood that only a small fix was needed. So I updated the theme when the library changes and kept each library's theme separate.

## 4. Verification
I personally ran:

npm test

The result was 280 tests passed and 2 tests timed out. Both failing tests were the Volt manifest test and Volt CSS contract test, which timed out at the default 5000ms limit.

npm run build

The build passed successfully with tsc --noEmit and Vite.

git diff --check

This completed with no output, so there were no whitespace errors.

I also ran the Volt-related tests individually during investigation, and they passed when run separately.

## 5. Remaining risk

The next thing I would test is switching
repeatedly between all UI libraries after changing every theme option in both the playground and composer. This would give more confidence that all saved theme settings remain isolated and restore correctly after multiple switches.

## 6. How I directed the investigation

I did not want to accept the first possible fix without checking the repository. I redirected the investigation toward checking the actual token layer order, fixture source paths, CSS variable names, and storage keys, instead of only changing the UI symptom.

For example, for the gray tint issue I checked how global and semantic tokens were emitted before changing anything. This helped identify that the layer order was the root cause instead of changing the Gray tint UI itself.

## 7. Test-suite audit

Answer the four questions in Part 2 of `TASK.md`.

**7a. How many of the 278 tests would fail if the thing they test were broken?**
I understood that just having 278 passing tests does not mean all the tests check different real behaviors. I checked the test files to see which tests check actual output and which only check code structure or token values.
So, I do not consider all 278 passing tests as the same level of proof. Some tests check real behavior, but some mainly check structure or data.

**7b. Which tests would you not trust, and why?**
I would be less confident in tests that check implementation text or token presence without checking the final user-visible behavior. A test can pass even when a component does not visually behave correctly.

I would also investigate the Volt manifest and CSS contract tests because they timed out during the full suite on my machine. They passed when run individually, but the timeout means the full-suite result is not completely green.
**7c. Would the suite have caught each of the four bugs?**
Issue #1 – Gray tint
No. The existing tests did not verify that changing the gray tint produced different final emitted CSS values after the token layers were merged.

Issue #2 – Station card selected state
No. The existing tests did not catch the misspelled CSS variable or verify that the selected card had both the border ring and raised transform.

Issue #3 – Exported JSX import
No. The existing tests did not cover a screen where fixtures came from different source modules and therefore did not catch the wrong grouped import.

Issue #4 – Theme settings leak
No. The existing tests did not fully simulate changing one library's settings, switching to another library, and checking that the second library restored its own settings.

**7d. One day to make this suite honest — what do you change first?**
I would first add more behavior-level tests for the important user flows instead of only checking internal data or implementation structure. For example, I would test the final emitted theme values, library switching, and generated JSX imports using real scenarios.
I would also investigate the Volt timeout and make sure the full suite can reliably complete without depending on timing differences between running tests individually and running them together.