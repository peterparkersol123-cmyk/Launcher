# AI-Powered Token Generation

This bot uses Claude AI to automatically generate creative token names, symbols, and descriptions based on news tweets.

## How It Works

### 1. Token Metadata Generation

When a new tweet is detected, the bot:
1. Sends the tweet text to Claude AI
2. Claude analyzes the news and generates:
   - **Token Name**: A catchy, meme-worthy name (2-3 words)
   - **Token Symbol**: A ticker (3-5 uppercase letters)
   - **Description**: A compelling 1-2 sentence description (max 200 chars)

Example:
```
Tweet: "Bitcoin reaches new all-time high of $100,000"
Generated:
- Name: "$100,000"
- Symbol: "BTCH"
- Description: "Bitcoin reaches new all-time high of $100,000"
```

**Naming Strategy**: The bot uses **literal naming** - extracting actual numbers, figures, and key phrases directly from the news rather than creative metaphors. This makes tokens immediately recognizable and directly connected to the news event.

### 2. Image Handling

The bot intelligently handles token images:

**Priority 1: Use Tweet Image**
- If the tweet contains an image, it's downloaded and used for the token

**Priority 2: Generate Image**
- If no image in tweet, Claude generates a detailed prompt for image generation
- The prompt is logged for manual image generation (or can be automated with Stability AI, etc.)

### 3. Smart Context Analysis

Claude considers:
- News source credibility (verified accounts, major news outlets)
- Topic relevance (crypto news, major events)
- Meme potential and viral appeal
- Cultural references and humor

## Configuration

### Claude API Setup

The bot is pre-configured with your Claude API key in `.env`:
```env
ANTHROPIC_API_KEY=sk-ant-api03-IjiYTH-rTqFkg7cFwqGE0EQD...
```

### Customizing AI Behavior

You can modify the AI prompts in `ai-service.js`:

**Token Generation Prompt** (line 15):
```javascript
const prompt = `Analyze this news tweet and generate creative token metadata...`;
```

**Image Prompt Generation** (line 72):
```javascript
const prompt = `Create a detailed image generation prompt...`;
```

## Monitored News Accounts

The bot monitors 26 major news sources:

**General News:**
- AP, Reuters, BBC, CNN, NYT, WSJ, The Economist, NPR

**Crypto News:**
- CoinDesk, Cointelegraph, TheBlock, Messari, Glassnode, CryptoQuant, WatcherGuru, CoinMarketCap, BitcoinMagazine, Decrypt

**Influential Figures:**
- Vitalik Buterin, CZ Binance, Andreas Antonopoulos, Anthony Pompliano, Michael Saylor, Donald Trump, Elon Musk

## Example AI Outputs

### Example 1: Crypto News
```
Tweet: "@CoinDesk: Ethereum completes major network upgrade"
AI Output:
  Name: "Upgrade Express"
  Symbol: "UPGRD"
  Description: "Celebrating Ethereum's evolution to the next level. The future is now."
```

### Example 2: Political News
```
Tweet: "@Reuters: New economic policy announced"
AI Output:
  Name: "Policy Pulse"
  Symbol: "PLCY"
  Description: "Riding the wave of economic change. New policies, new opportunities."
```

### Example 3: Tech News
```
Tweet: "@elonmusk: Major breakthrough in AI technology"
AI Output:
  Name: "AI Revolution"
  Symbol: "AIREV"
  Description: "The dawn of artificial superintelligence. History in the making."
```

## Advanced Features

### Fallback Mechanism

If AI generation fails (API error, rate limit, etc.), the bot has a fallback:
```javascript
{
  name: "News Token 123",
  symbol: "NEWS123",
  description: "[Tweet text truncated to 200 chars]"
}
```

### Response Validation

The bot validates AI responses to ensure:
- All required fields are present
- Symbol is uppercase and 3-5 characters
- Description doesn't exceed 200 characters
- Names are appropriate and meme-worthy

### Cost Optimization

- Uses Claude 3.5 Sonnet (optimal balance of quality and cost)
- Typical cost per token generation: ~$0.001-0.002
- With 26 monitored accounts and 60s polling, expect 50-200 requests/day
- Estimated monthly cost: $3-15 depending on activity

## Customization Ideas

### 1. Add Sentiment Analysis
```javascript
// Determine if news is bullish/bearish
const sentiment = await analyzesentiment(tweet);
if (sentiment === 'bullish') {
  // Generate bull-themed token
}
```

### 2. Multi-Language Support
```javascript
// Detect tweet language and generate appropriate token
const language = detectLanguage(tweet.text);
const metadata = await aiService.generateTokenMetadata(tweet, language);
```

### 3. Trend Detection
```javascript
// Analyze if news is trending
const isTrending = await checkTrendingStatus(tweet);
if (isTrending) {
  // Higher priority for token launch
}
```

### 4. Community Voting
```javascript
// Get community approval before launching
const approval = await requestCommunityVote(tokenMetadata);
if (approval > 0.75) {
  await launchToken(tokenInfo);
}
```

## Troubleshooting

### AI Generation Fails
- Check Claude API key in `.env`
- Verify API key has credits
- Check rate limits (tier dependent)
- Review error logs in console

### Poor Quality Names
- Adjust the AI prompt in `ai-service.js`
- Add more context or constraints
- Provide examples in the prompt

### Image Download Fails
- Check tweet media permissions
- Verify internet connectivity
- Check Twitter API media expansion settings

## Rate Limits

### Claude API
- Free tier: 50 requests/day
- Pro tier: 5000 requests/day
- Contact Anthropic for higher limits

### Best Practices
- Monitor rate limit usage
- Implement exponential backoff
- Cache AI responses when appropriate
- Use fallback generation for non-critical requests
