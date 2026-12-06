import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

export default authkitMiddleware({
	middlewareAuth: {
		enabled: true,
		unauthenticatedPaths: [
			"/",
			"/api/trpc/contact.submit",
			"/api/telemetry/ingest",
		],
	},
});

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
