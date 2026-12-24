# Request to save in Quarterback Cadence before coding

Save this with **New request** in Cadence and **approve version 1** before any code for the
change exists. Copy the fields exactly, so every release-test run starts from the same approved version.

## Title

Add shipping without changing tax rounding

## Repository

`<owner>/invoice-js-demo` (the public demo repo, once the owner publishes it; not published yet)

## Description (the original request)

Add a shipping charge to invoices. Orders with an item subtotal over $50.00 ship free;
every other order pays a flat $5.99 shipping charge. Shipping must appear as its own line
on the invoice. Tax must keep working exactly as it does today: 8.25% of the item subtotal
(never of shipping), rounded half-up to the cent.

## Acceptance criteria

- **C1** Orders with an item subtotal over $50.00 ship free; otherwise shipping is $5.99.
- **C2** Tax is computed on the item subtotal only and rounded half-up to the cent (unchanged behaviour; for example tax on $10.00 is $0.83).
- **C3** The invoice breakdown shows shipping as its own `shipping` line, separate from subtotal and tax.
- **C4** Existing tests keep running; none are skipped or removed.

## Exclusions

- No change to currency formatting (`formatCents`).
