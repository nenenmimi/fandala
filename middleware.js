import links from './links.json';

export const config = {
  // সাইটের যেকোনো পাথ বা 404 লিংকে হিট করলেই এটি কাজ করবে
  matcher: '/:path*',
};

export default function middleware(request) {
  // যদি links.json খালি থাকে তবে সাধারণ রেসপন্স দেবে
  if (!links || links.length === 0) {
    return new Response('No links configured.', { status: 404 });
  }

  // লিস্ট থেকে র‍্যান্ডমলি একটি লিংক বেছে নেওয়া
  const randomIndex = Math.floor(Math.random() * links.length);
  const targetUrl = links[randomIndex];

  // ৩0৭ (Temporary Redirect) দিয়ে ভিজিটরকে নতুন লিংকে পাঠিয়ে দেওয়া
  // 307 ব্যবহার করলে ব্রাউজার লিংকটি ক্যাশ করে রাখে না, ফলে প্রতিবার নতুন র‍্যান্ডম লিংক পাবে
  return Response.redirect(targetUrl, 307);
}