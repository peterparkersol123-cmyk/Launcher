# Quick Start Guide

## Step-by-Step Setup

### 1. Get X (Twitter) API Credentials

1. Go to https://developer.twitter.com/
2. Sign in and create a new Project
3. Create a new App within the project
4. Go to "Keys and tokens" tab
5. Generate and save:
   - API Key
   - API Secret
   - Access Token
   - Access Token Secret
   - Bearer Token

### 2. Set Up Solana Wallet

Generate a new keypair (or use existing):
```bash
solana-keygen new -o keypair.json
```

Fund the wallet with SOL (for transaction fees and token creation):
```bash
solana airdrop 1 <YOUR_WALLET_ADDRESS> # On devnet
# On mainnet: transfer SOL from an exchange or another wallet
```

### 3. Configure Environment Variables

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
X_API_KEY=your_actual_api_key
X_API_SECRET=your_actual_secret
X_ACCESS_TOKEN=your_actual_token
X_ACCESS_SECRET=your_actual_token_secret
X_BEARER_TOKEN=your_actual_bearer_token

SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_PRIVATE_KEY=your_private_key_if_not_using_keypair_file
```

### 4. Configure Accounts to Monitor

Edit `config.json`:
```json
{
  "xAccounts": [
    "vitalik",
    "naval",
    "balajis"
  ],
  "solana": {
    "rpcUrl": "https://api.mainnet-beta.solana.com",
    "keypairPath": "./keypair.json"
  },
  "pump": {
    "priorityFee": 0.0001
  },
  "monitoring": {
    "pollIntervalSeconds": 60,
    "keywords": ["launch", "new", "announcing"]
  }
}
```

### 5. Run the Bot

Start monitoring:
```bash
npm start
```

The bot will:
1. Connect to X API
2. Monitor specified accounts
3. Analyze new tweets
4. Auto-launch tokens when criteria are met

## Testing Without Launching Tokens

To test the monitoring without launching actual tokens:

1. Comment out the token launch call in `index.js`:
```javascript
// await this.launchToken(analysis.tokenInfo);
console.log('Would launch token:', analysis.tokenInfo);
```

2. Run the bot:
```bash
npm start
```

## Important Notes

### Before Running on Mainnet

- Test thoroughly on devnet first
- Understand Pump.fun fees and requirements
- Ensure sufficient SOL balance
- Review tweet analysis logic carefully
- Consider implementing manual approval for launches

### Costs

Each token launch costs:
- Solana transaction fees (~0.000005 SOL)
- Pump.fun creation fees (check current rates)
- Priority fees (configurable in config.json)

### Rate Limits

- X API has rate limits (check your tier)
- Consider using longer polling intervals
- Handle rate limit errors gracefully

## Customization Examples

### Filter by Engagement

Only launch for tweets with high engagement:

```javascript
async analyzeTweet(tweet) {
  // Require minimum engagement
  if (tweet.metrics.like_count < 100) {
    return { shouldLaunch: false };
  }

  // Rest of analysis...
}
```

### Keyword Filtering

Edit `config.json`:
```json
{
  "monitoring": {
    "keywords": ["launching", "new token", "presale"]
  }
}
```

### AI-Powered Analysis

Integrate OpenAI for smart analysis:

```javascript
async analyzeTweet(tweet) {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{
      role: "user",
      content: `Analyze this tweet and determine if it announces a new crypto project: ${tweet.text}`
    }]
  });

  // Parse response and extract token info
}
```

## Monitoring

Check logs:
```bash
tail -f launches.json  # View launch history
cat processed_tweets.json  # View processed tweets
```

## Troubleshooting

### "X API credentials invalid"
- Double-check credentials in `.env`
- Ensure app has read permissions
- Regenerate tokens if needed

### "Insufficient SOL balance"
- Check wallet balance: `solana balance`
- Fund the wallet

### "PumpFun SDK error"
- Verify SDK version compatibility
- Check Solana network status
- Ensure RPC endpoint is accessible

## Safety Checklist

- [ ] Tested on devnet first
- [ ] Reviewed tweet analysis logic
- [ ] Set appropriate monitoring interval
- [ ] Configured keyword filters
- [ ] Sufficient but not excessive SOL in wallet
- [ ] Monitoring alerts set up
- [ ] Backup of keypair secured
- [ ] `.env` and `keypair.json` in `.gitignore`

## Next Steps

1. Implement image generation for tokens
2. Add Telegram notifications
3. Create web dashboard
4. Implement approval workflow
5. Add analytics and reporting
