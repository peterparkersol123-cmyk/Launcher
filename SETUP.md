# Complete Setup Guide

## ✅ What's Already Done

The bot is now configured with:
- ✅ 26 major news accounts to monitor (AP, Reuters, crypto news, influential figures)
- ✅ Claude AI integration for token name/symbol generation
- ✅ Image handling (use tweet image or generate new one)
- ✅ Your Claude API key configured

## 🔧 What You Need to Configure

### 1. X (Twitter) API Credentials

Edit `.env` and add your X API credentials:

```env
X_API_KEY=your_actual_api_key
X_API_SECRET=your_actual_api_secret
X_ACCESS_TOKEN=your_actual_access_token
X_ACCESS_SECRET=your_actual_access_secret
X_BEARER_TOKEN=your_actual_bearer_token
```

Get these from: https://developer.twitter.com/

### 2. Solana Wallet

Create a keypair:
```bash
solana-keygen new -o keypair.json
```

Fund it with SOL:
```bash
# On mainnet: Send SOL from exchange
# On devnet: solana airdrop 1 <ADDRESS> --url devnet
```

## 🚀 Running the Bot

### Method 1: Using the run script (Recommended)

```bash
./run.sh
```

This automatically loads all environment variables from `.env`.

### Method 2: Manual environment setup

```bash
export $(grep -v '^#' .env | xargs)
node index.js
```

### Method 3: Test individual components

Test AI generation:
```bash
export $(grep -v '^#' .env | xargs)
node test-ai.js
```

## 📋 Monitored Accounts

The bot currently monitors 26 accounts:

**General News (8):**
- @AP, @Reuters, @BBCBreaking, @BBCNews
- @cnnbrk, @nytimes, @WSJ, @TheEconomist, @NPR

**Crypto News (9):**
- @CoinDesk, @Cointelegraph, @TheBlock__
- @MessariCrypto, @glassnode, @cryptoquant_com
- @WatcherGuru, @CoinMarketCap, @BitcoinMagazine, @DecryptMedia

**Influential Figures (8):**
- @VitalikButerin, @cz_binance, @aantonop
- @APompliano, @saylor, @realDonaldTrump, @elonmusk

## 🤖 How AI Works

When a new tweet is detected:
1. **Claude AI analyzes** the tweet content
2. **Generates creative metadata:**
   - Token Name (catchy, meme-worthy)
   - Symbol (3-5 letters)
   - Description (compelling, 1-2 sentences)
3. **Handles images:**
   - Uses tweet image if available
   - Generates image prompt if not

Example:
```
Tweet: "Bitcoin reaches $100k"
AI Output:
  Name: "Moon Milestone"
  Symbol: "MOON"
  Description: "Celebrating Bitcoin's historic climb to six figures!"
```

## ⚙️ Configuration

Edit `config.json` to customize:

```json
{
  "monitoring": {
    "pollIntervalSeconds": 60,  // How often to check for tweets
    "keywords": []  // Empty = monitor all tweets, or add specific keywords
  },
  "pump": {
    "priorityFee": 0.0001  // Solana priority fee
  }
}
```

## 🔒 Important Security Notes

- ✅ `.env` and `keypair.json` are in `.gitignore`
- ✅ Never commit API keys or private keys
- ✅ Test on devnet before mainnet
- ✅ Start with small SOL amounts

## 💰 Costs

**Per Token Launch:**
- Solana transaction fees: ~0.000005 SOL
- Pump.fun creation fee: varies
- Priority fees: configurable

**AI Generation:**
- Claude API: ~$0.001-0.002 per token
- Estimated monthly: $3-15 (depends on activity)

## 🐛 Troubleshooting

### "Could not resolve authentication method"
Run with the shell script or export environment variables:
```bash
./run.sh
# OR
export $(grep -v '^#' .env | xargs)
node index.js
```

### "X API credentials invalid"
- Check credentials in `.env`
- Ensure app has read permissions
- Verify bearer token is correct

### "Insufficient SOL balance"
```bash
solana balance ./keypair.json
# Fund the wallet if needed
```

## 📊 Monitoring

**View launch history:**
```bash
cat launches.json | jq .
```

**View processed tweets:**
```bash
cat processed_tweets.json
```

**Check token images:**
```bash
ls -lh token_images/
```

## 🎯 Next Steps

1. ✅ Add X API credentials to `.env`
2. ✅ Create and fund Solana keypair
3. ✅ Test on devnet first
4. ✅ Run `./run.sh` to start

## 📖 Additional Documentation

- `README.md` - Full documentation
- `AI_FEATURES.md` - Details on AI integration
- `QUICKSTART.md` - Quick setup guide

## ⚠️ Disclaimer

This bot will automatically spend SOL to create tokens. Always:
- Test thoroughly on devnet
- Start with small amounts
- Monitor closely
- Understand Pump.fun mechanics

You are responsible for all tokens created and costs incurred.
