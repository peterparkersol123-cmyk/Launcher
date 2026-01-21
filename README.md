# Pump.fun Token Auto Launcher

Automatically launch tokens on Pump.fun based on news from specified X (Twitter) accounts.

## Features

- Monitor multiple X accounts for tweets
- Analyze tweets to determine if they should trigger a token launch
- Automatically create tokens using Pump.fun SDK
- Configurable keywords and monitoring intervals
- Launch logging and history tracking

## Prerequisites

- Node.js (v16 or higher)
- Solana wallet with SOL for transaction fees
- X (Twitter) API credentials (Developer Account)
- Optional: OpenAI API key for advanced tweet analysis

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install additional required packages:
```bash
npm install dotenv twitter-api-v2 @solana/web3.js
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Fill in your credentials in `.env`

5. Create a Solana keypair file:
```bash
# Generate a new keypair (or use existing)
solana-keygen new -o keypair.json
```

## Configuration

Edit `config.json` to customize:

```json
{
  "xAccounts": [
    "vitalik",
    "elonmusk"
  ],
  "solana": {
    "rpcUrl": "https://api.mainnet-beta.solana.com",
    "keypairPath": "./keypair.json"
  },
  "pump": {
    "priorityFee": 0.0001
  },
  "monitoring": {
    "pollIntervalSeconds": 30,
    "keywords": ["launch", "announcing", "new project"]
  }
}
```

### Configuration Options

- **xAccounts**: Array of X usernames to monitor (without @)
- **solana.rpcUrl**: Solana RPC endpoint
- **solana.keypairPath**: Path to your Solana wallet keypair
- **pump.priorityFee**: Priority fee in SOL for transactions
- **monitoring.pollIntervalSeconds**: How often to check for new tweets
- **monitoring.keywords**: Optional keywords to filter tweets (empty array = monitor all)

## X (Twitter) API Setup

1. Go to https://developer.twitter.com/
2. Create a new project and app
3. Get your API keys and tokens
4. Set appropriate permissions (read-only is sufficient)
5. Add credentials to `.env`

## Usage

### Basic Usage

Start the bot:
```bash
node index.js
```

### Test Mode

You can test the bot without actually launching tokens by modifying the `launchToken` method to run in dry-run mode.

## Architecture

### Main Components

1. **index.js** - Main bot logic and token launching
2. **twitter-monitor.js** - X API integration and tweet fetching
3. **config.json** - Bot configuration
4. **.env** - Credentials (keep secret!)

### Data Files

- **processed_tweets.json** - Tracks which tweets have been processed
- **launches.json** - Log of all token launches (success and failures)

## Token Launch Flow

1. Bot polls X accounts for new tweets
2. Filters tweets based on keywords (if configured)
3. Analyzes tweet content to extract token information
4. Creates token metadata (name, symbol, description)
5. Calls Pump.fun SDK to create token
6. Logs launch result

## Customization

### Custom Tweet Analysis

Modify the `analyzeTweet` method in `index.js` to implement custom logic:

```javascript
async analyzeTweet(tweet) {
  // Add your custom analysis logic
  // Return { shouldLaunch: true/false, tokenInfo: {...} }
}
```

### Custom Token Info Extraction

Modify the `extractTokenInfo` method to better parse tweets:

```javascript
extractTokenInfo(tweet) {
  // Extract name, symbol, description, links
  return {
    name: '...',
    symbol: '...',
    description: '...',
    twitter: '...',
    website: '...'
  };
}
```

### Add Image Generation

You can integrate with image generation services (DALL-E, Stable Diffusion) to create token images automatically.

## Safety & Best Practices

### Important Notes

- **Test on devnet first** before using mainnet
- Ensure you have sufficient SOL for transaction fees
- Token creation costs SOL (check current Pump.fun fees)
- Consider rate limits for X API and Solana RPC
- Review tweets carefully before auto-launching
- Set up monitoring alerts for bot activity

### Risk Warnings

- This bot will automatically spend SOL to create tokens
- Make sure tweet analysis logic is robust
- Consider implementing approval workflows for high-value operations
- Monitor for failed transactions and handle errors appropriately

## Monitoring & Logs

The bot maintains several log files:

- **processed_tweets.json** - Tweet IDs that have been processed
- **launches.json** - Complete history of token launches

Check these files regularly to monitor bot activity.

## Troubleshooting

### Common Issues

1. **X API errors**: Check rate limits and API credentials
2. **Solana transaction failures**: Ensure sufficient SOL balance
3. **PumpFun SDK errors**: Verify SDK version and network compatibility

### Debug Mode

Enable verbose logging by modifying the console.log statements or adding a debug flag.

## Roadmap

Potential enhancements:

- [ ] AI-powered tweet analysis using OpenAI/Claude
- [ ] Automatic token image generation
- [ ] Webhook support for real-time monitoring
- [ ] Web dashboard for monitoring and control
- [ ] Multi-signature approval workflow
- [ ] Advanced filtering and risk scoring
- [ ] Telegram bot integration
- [ ] Performance analytics and reporting

## License

MIT

## Disclaimer

This tool is for educational purposes. Use at your own risk. Always test thoroughly before deploying with real funds. The authors are not responsible for any financial losses.
