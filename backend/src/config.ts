// Loads backend/.env (if it exists) into process.env, then exposes typed settings.
// process.loadEnvFile is built into Node.js, so we don't need the dotenv package.
try {
  process.loadEnvFile('.env')
} catch {
  // No .env file: fine. Defaults below apply, and in production the hosting
  // platform sets real environment variables instead.
}

export const config = {
  // Port the backend listens on. The frontend's BACKEND_URL must match it.
  port: Number(process.env.PORT) || 3001,

  // AWS region where Bedrock is enabled for our account.
  awsRegion: process.env.AWS_REGION || 'us-east-1',

  // Bedrock model ID for Claude. Bedrock IDs use the "anthropic." prefix.
  claudeModel: process.env.CLAUDE_MODEL || 'anthropic.claude-opus-5-5',
}
