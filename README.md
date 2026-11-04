# Expense Splitter

Web app to split shared expenses within a group: enter who took part and how much each person paid, and it tells you who has to transfer how much to whom.

**Live demo:** https://divisiondegastos.netlify.app/

## How it works

1. Add the participants and the amount each one spent.
2. The app computes the average per person.
3. People who paid less than the average are debtors; people who paid more are creditors.
4. The largest debtor is matched with the largest creditor, transferring the smaller of both amounts, until every balance is settled. This keeps the number of transfers low instead of everyone paying everyone.

## Tech stack

- React 19 (Create React App)
- Deployed on Netlify

## Run locally

```bash
npm install
npm start
```
