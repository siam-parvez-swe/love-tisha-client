LOVE WEBSITE 3 — EMAIL ONLY (Frontend)

তিনটি আসল ছবি public/photos-এ আছে। আগের চিঠি, responsive layout এবং proposal অপরিবর্তিত। /admin route সরানো হয়েছে।

Local: .env-এ NEXT_PUBLIC_API_URL=http://localhost:5000 রাখুন। Node.js 22+ দিয়ে npm run dev চালান, তারপর http://localhost:3000 খুলুন।
Vercel: আলাদা frontend repository। Framework Other, Root Directory ফাঁকা, Build npm run build, Output dist। Environment-এ NEXT_PUBLIC_API_URL=Render backend-এর HTTPS URL বসিয়ে redeploy করুন।

Backend যদি email provider-এর acceptance নিশ্চিত না করে, form-এর খসড়া রাখা হবে এবং একই লেখা আবার পাঠালে একই request ID ব্যবহার হবে। আগের সব success message শুধু provider acceptance হলে আসে।

নিজেদের ছবি public site-এ প্রকাশ করার আগে সম্মতি নিশ্চিত করুন। .env GitHub-এ commit করবেন না। নিজের গান public/music.mp3 হিসেবে যোগ করুন।
