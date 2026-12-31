# Expense Ledger (Syed Sohel Rana)

## Netlify ডেপ্লয়
1. GitHub-এ নতুন **Private** repository খুলে এই ফোল্ডারের ভেতরের সব ফাইল ও ফোল্ডার আপলোড করুন (netlify.toml যেন একদম উপরে থাকে)।
2. Netlify: Add new project → Import an existing project → GitHub → repository বাছাই করুন। Build command খালি থাকবে।
3. Project configuration → Environment variables → `APP_PASSWORD` যোগ করুন (লম্বা, অন্তত ৮ অক্ষরের পাসওয়ার্ড)।
4. Deploys → Trigger deploy → Deploy project।

## ডাটাবেজ
Netlify Blobs ব্যবহার করা হয়েছে, আলাদা সেটআপ লাগে না।

## পুরোনো ডাটা আনা
পুরোনো অ্যাপে Settings → Download backup, তারপর নতুন সাইটে Settings → Restore from backup file।

## সীমাবদ্ধতা
একটি পাসওয়ার্ডে একজন ইউজার। আলাদা রেজিস্ট্রেশন, Admin ও স্বয়ংক্রিয় ব্যাকআপ নেই।
