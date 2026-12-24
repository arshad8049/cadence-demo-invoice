# invoice-js (Quarterback Cadence demo)

A tiny invoice calculator. All money is integer cents. Tax is 8.25% of the item subtotal,
rounded half-up to the cent.

```
node --test
```

Demo material for the Quarterback Cadence release test (KAN-131). Branches: `main` (baseline),
`add-shipping` (the change under review), `fix-rounding` (the fix, on top of `add-shipping`).
