# Building with Taan

Rules for anyone writing screens in this project, including AI coding tools. Components are in `components/taan/`.

## Before you write a screen

1. Say in one sentence what the person came to do. That is the biggest thing on the screen.
2. Use the real words and numbers of the job. If you have none, write believable samples and tell the owner which parts are samples.
3. Pick one cloth (`data-cloth` on `<html>`: none, `dhara` or `sal`) and keep it for the whole product.

## Layout

- Start content at the left edge. Centre a block only when it is alone on the screen, such as a sign-in form.
- Let sizes differ. One wide column beside one narrow column suits most work. Do not lay out three or four equal cards by habit.
- `Sheet` is for one bounded piece of work: a form, a bill, a message. Plain text and tables sit straight on the ground. Never put a Sheet inside a Sheet.
- Separate groups with space first and one `--t-line` rule second.
- Check 360px, 700px and 1200px widths. Nothing may scroll sideways except a table inside its own wrapper.

## Colour

- Use only `--t-*` variables. Do not add hex values, gradients, glows, blurred glass or soft drop shadows.
- `--t-main` marks what can be acted on. Use one `look="main"` button in a view.
- `--t-second` is for weaves and large fields. It is too light for text on a light ground.
- Status uses `Tag` or `Notice`, which carry a glyph and words. Never signal with colour alone.

## Weave

- A weave must stand for something: a person (`Avatar`), progress (`Progress`), the open tab, an empty place (`Empty`), or the product itself.
- Feed it the real name or id, so the same thing always looks the same.
- Never put text directly on a weave. Lay a `Sheet` over it.

## Type

- Headings use `t-title`. It is narrow and heavy, so set it large: at least 1.5rem.
- Sentence case everywhere. No all-capitals labels above headings, no single coloured or italic word in a heading, no 01, 02, 03 unless order matters.
- Body text is 1rem and lines stay under 70 characters. Nothing is smaller than 0.875rem.

## Motion

- The parts already move, in steps. Do not add fades, slides, bounces or scroll effects around them.
- `motion="weave"` suits one weave that has just appeared. `motion="run"` suits one large weave on a page and needs a pause button.
- Use `Progress` when you can count what is left, and `Loading` when you can't. Both say it in words too.

## Words

- Buttons say what happens: "Save booking", not "Submit".
- Errors say what is wrong and how to fix it.
- No slogans, no invented customer quotes, no invented statistics, no emoji as icons. Use `Icon`.

## Shape

- Corners are square, or stepped with `t-cut`. Do not add `border-radius`.
- Do not mark a box with a thick coloured line on one side.

## Access

- Every input has a visible label through its component. A placeholder is not a label.
- Keep the focus outline. Keep targets 44px tall.
- Heading levels go in order, with one `h1`.
- Changed the colours? Run the contrast test in the Taan repository against your values.
