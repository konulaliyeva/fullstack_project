import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

// export const config = {
//   matcher: [
//     "/((?!api|_next/static|_next/image|favicon.ico|video|media|fonts|pdf|files).*)",
//     "/([\\w-]+)?/users/(.+)",
//   ],
// };
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|video|media|fonts|pdf|files|auth).*)",
    "/([\\w-]+)?/users/(.+)",
  ],
};
