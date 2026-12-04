const links = [
  "https://www.google.com",
  "https://www.youtube.com",
  "https://www.github.com"
];

export const config = {
  // '/:path+' মানে হলো মেইন ডোমেইন (/) বাদে অন্য যেকোনো পাথ (যেমন /abc, /123)
  matcher: '/:path+',
};

export default function middleware(request) {
  if (!links || links.length === 0) {
    return new Response('No links configured.', { status: 404 });
  }

  const randomIndex = Math.floor(Math.random() * links.length);
  const targetUrl = links[randomIndex];

  return Response.redirect(targetUrl, 307);
}
