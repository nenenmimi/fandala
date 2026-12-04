const links = [
  "https://www.google.com",
  "https://www.youtube.com",
  "https://www.github.com"
];

export const config = {
  // মেইন ডোমেইন (/) এবং favicon.ico বাদে বাকি সব পাথে কাজ করবে
  matcher: [
    '/((?!favicon.ico|robots.txt).+)',
  ],
};

export default function middleware(request) {
  if (!links || links.length === 0) {
    return new Response('No links configured.', { status: 404 });
  }

  const randomIndex = Math.floor(Math.random() * links.length);
  const targetUrl = links[randomIndex];

  return Response.redirect(targetUrl, 307);
}
