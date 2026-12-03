import { AnthropicBedrockMantle } from '@anthropic-ai/bedrock-sdk'
import { config } from './config.ts'

// Client for calling Claude through AWS Bedrock.
//
// There are no AWS keys here on purpose. The SDK finds credentials using the
// standard AWS chain: locally that's the session created by `aws login`, and in
// production it's the role the hosting platform attaches to the server.
//
// Nothing calls Claude yet. Later tickets will use it like this:
//   const msg = await claude.messages.create({ model: config.claudeModel, ... })
export const claude = new AnthropicBedrockMantle({ awsRegion: config.awsRegion })
