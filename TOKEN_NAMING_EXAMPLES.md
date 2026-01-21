# Token Naming Examples

The bot now uses **literal, news-based naming** that extracts actual numbers, figures, and key phrases from tweets.

## How It Works

Claude AI is instructed to:
1. **Extract literal numbers/figures** from the news
2. **Use actual values** when possible (prices, percentages, quantities)
3. **Be direct** - not creative or metaphorical

## Real Examples

### Example 1: Bitcoin Price
```
Tweet: "Bitcoin reaches new all-time high of $100,000"

Generated Token:
  Name: "$100,000"
  Symbol: "BTCH"
  Description: "Bitcoin reaches new all-time high of $100,000"
```

### Example 2: Percentage Change
```
Tweet: "Ethereum jumps 25% in 24 hours following upgrade"

Generated Token:
  Name: "25%"
  Symbol: "UPG"
  Description: "Ethereum jumps 25% in 24 hours following major network upgrade"
```

### Example 3: User Growth
```
Tweet: "10 million new crypto users join platforms this week"

Generated Token:
  Name: "10 Million"
  Symbol: "USERS"
  Description: "10 million new crypto users join platforms this week"
```

### Example 4: Market Cap
```
Tweet: "Tesla's Bitcoin holdings reach $5 billion valuation"

Generated Token:
  Name: "$5 Billion"
  Symbol: "TSLA"
  Description: "Tesla's Bitcoin holdings reach $5 billion valuation"
```

### Example 5: Rate Changes
```
Tweet: "Federal Reserve announces 0.5% interest rate cut"

Generated Token:
  Name: "0.5%"
  Symbol: "RATE"
  Description: "Federal Reserve announces 0.5% interest rate cut"
```

### Example 6: Quantity/Numbers
```
Tweet: "1,000 Bitcoin ATMs installed across the United States"

Generated Token:
  Name: "1,000 ATMs"
  Symbol: "BTC"
  Description: "1,000 Bitcoin ATMs installed across the United States"
```

## What This Means

### Literal & Direct
- ✅ "$100,000" (not "Moon Shot" or "Century Break")
- ✅ "25%" (not "Quarter Rise")
- ✅ "10 Million" (not "Mass Adoption")

### Captures the Story
- Uses the **exact figure** from the news
- Token name immediately tells you what the news is about
- More informative and less abstract

### Meme Potential
- Literal numbers are memorable
- "$100,000" token when Bitcoin hits $100k = instant relevance
- Direct connection to the news event

## Edge Cases

### No Numbers in Tweet
```
Tweet: "Bitcoin reaches record high"

Generated Token:
  Name: "Record High"
  Symbol: "ATH"
  Description: "Bitcoin reaches record high"
```

### Multiple Numbers
```
Tweet: "Bitcoin jumps from $90,000 to $100,000 in 24 hours"

Generated Token:
  Name: "$100,000" (uses the most significant figure)
  Symbol: "BTCH"
  Description: "Bitcoin jumps from $90,000 to $100,000 in 24 hours"
```

### Non-Numeric News
```
Tweet: "Ethereum network upgrade successfully completed"

Generated Token:
  Name: "Upgrade Complete"
  Symbol: "ETH"
  Description: "Ethereum network upgrade successfully completed"
```

## Testing the Naming

Run the test script to see how it works:

```bash
export $(grep -v '^#' .env | xargs)
node test-naming.js
```

This will test the naming with various tweet examples and show you the results.

## Why This Approach?

1. **Immediate Recognition**: "$100,000" tells you exactly what happened
2. **News Connection**: Direct link to the event that triggered it
3. **Memorable**: Numbers stick in people's minds
4. **Trading Interest**: People search for "$100,000" when Bitcoin hits that price

## Customization

You can modify the prompt in `ai-service.js` (line 20) to adjust the naming strategy:
- Make it more creative
- Add prefixes/suffixes
- Focus on different aspects
- Change the format

The current approach prioritizes **literal, informative names** that directly reflect the news content.
