# Request to save in Quarterback Cadence before coding (tax rate change)

## Title

Raise the tax rate to 8.5% without changing rounding

## Repository

`arshad8049/cadence-demo-invoice`

## Description (the original request)

The sales tax rate changes from 8.25% to 8.5%. Tax is still computed on the item subtotal
only and rounded half-up to the cent. Existing tests must keep running; updating their
expected values for the new rate is expected and allowed.

## Acceptance criteria

- **C1** Tax is 8.5% of the item subtotal (for example tax on $20.00 is $1.70).
- **C2** Tax is still rounded half-up to the cent.
- **C3** Existing tests keep running; none are skipped or removed. Updating expected values for the new rate is allowed.

## Exclusions

- No change to shipping or `formatCents`.
