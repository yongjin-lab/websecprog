This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## SNS practice routes

- `/posts`: public feed and post detail pages
- `/posts/new`: write a post, save an anonymous draft, or publish while signed in
- `/drafts`: resume the current browser's anonymous draft (expires after 7 days)
- `/my/posts`: list, edit, and delete only the signed-in user's posts
- `/admin/reports`: review reports and keep, hide, or remove a post

To grant the SNS moderation role, set that account's `role` field to `admin` in MongoDB. New accounts default to `user`, and public sign-up does not accept a role. After changing a role, sign out and sign in again so the JWT session receives the new role.

Report decisions update both the report record and post in one MongoDB transaction, so use MongoDB Atlas or another replica-set deployment that supports transactions.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
