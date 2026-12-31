# Income and Expense (Syed Sohel Rana)

## Netlify ডেপ্লয়
1. GitHub-এ নতুন **Private** repository খুলে এই ফোল্ডারের ভেতরের সব ফাইল ও ফোল্ডার আপলোড করুন (netlify.toml যেন একদম উপরে থাকে)।
2. Netlify: Add new project → Import an existing project → GitHub → repository বাছাই করুন। Build command খালি থাকবে।
3. প্রজেক্টের visibility **Private** রাখুন (নিচের "নিরাপত্তা" অংশ দেখুন)। কোনো Environment variable লাগে না।
4. Deploys → Trigger deploy → Deploy project।

## নিরাপত্তা (গুরুত্বপূর্ণ)
অ্যাপের নিজের কোনো পাসওয়ার্ড নেই, খুললেই সরাসরি চালু হয়। `APP_PASSWORD` আর ব্যবহার হয় না; Netlify-তে আগে যোগ করা থাকলে মুছে ফেলতে পারেন।

**Netlify-র visitor access protection (Private, টিম লগইন) সবসময় চালু রাখতে হবে।** এটি বন্ধ করলে বা প্রজেক্ট Public করলে লিংক জানা যে কেউ সব হিসাব দেখতে ও বদলাতে পারবে।

## ডাটাবেজ
Netlify Blobs ব্যবহার করা হয়েছে, আলাদা সেটআপ লাগে না।

## পুরোনো ডাটা আনা
পুরোনো অ্যাপে Settings → Download backup, তারপর নতুন সাইটে Settings → Restore from backup file।

## সীমাবদ্ধতা
সাইটে ঢুকতে পারা সবাই একই হিসাব দেখেন ও বদলাতে পারেন। আলাদা রেজিস্ট্রেশন, Admin ও স্বয়ংক্রিয় ব্যাকআপ নেই।
