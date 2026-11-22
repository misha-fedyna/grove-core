export default () => ({
	port: Number(process.env.PORT ?? 4000),
	databaseUrl: process.env.DATABASE_URL,
	supabase: {
		url: process.env.SUPABASE_URL,
	},
});
