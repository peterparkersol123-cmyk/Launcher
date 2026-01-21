const Anthropic = require('@anthropic-ai/sdk');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Load .env file with explicit path
require('dotenv').config({ path: path.join(__dirname, '.env') });

class AIService {
  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    console.log('Anthropic API Key check:', apiKey ? `Found (${apiKey.substring(0, 15)}...)` : 'NOT FOUND');

    this.anthropic = new Anthropic({
      apiKey: apiKey
    });
  }

  async generateTokenMetadata(tweet) {
    const prompt = `Analyze this news tweet and generate token metadata for a meme coin launch on Pump.fun:

Tweet: "${tweet.text}"
Author: @${tweet.author_username}

Generate a JSON response with:
1. name: Extract the most important number, figure, or key phrase from the news. Be LITERAL and direct. Examples:
   - "Bitcoin reaches $100,000" → name: "$100,000"
   - "Ethereum up 25%" → name: "25%"
   - "10 million users" → name: "10 Million"
   - "New record high" → name: "Record High"
   Use the actual numbers/figures from the tweet when possible.

2. symbol: A ticker symbol (3-5 uppercase letters) related to the name

3. description: A brief description of what the news is about (max 200 chars)

Be direct and literal with the name - use actual numbers, figures, or key phrases from the news.

Respond ONLY with valid JSON in this exact format:
{
  "name": "Token Name Here",
  "symbol": "TICKER",
  "description": "Description here"
}`;

    try {
      const message = await this.anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 500,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const responseText = message.content[0].text;

      // Extract JSON from response (in case there's extra text)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Failed to extract JSON from AI response');
      }

      const metadata = JSON.parse(jsonMatch[0]);

      // Validate required fields
      if (!metadata.name || !metadata.symbol || !metadata.description) {
        throw new Error('Missing required fields in AI response');
      }

      // Ensure symbol is uppercase and valid length
      metadata.symbol = metadata.symbol.toUpperCase().substring(0, 5);

      // Ensure description is within limit
      metadata.description = metadata.description.substring(0, 200);

      console.log('AI Generated Metadata:', metadata);

      return metadata;

    } catch (error) {
      console.error('Error generating token metadata:', error);

      // Fallback to basic generation
      return this.generateFallbackMetadata(tweet);
    }
  }

  generateFallbackMetadata(tweet) {
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 1000);

    return {
      name: `News Token ${randomNum}`,
      symbol: `NEWS${randomNum}`,
      description: tweet.text.substring(0, 200)
    };
  }

  async generateImagePrompt(tokenMetadata, tweet) {
    const prompt = `Create a detailed image generation prompt for a crypto token logo based on this:

Token Name: ${tokenMetadata.name}
Symbol: ${tokenMetadata.symbol}
Description: ${tokenMetadata.description}
News Context: ${tweet.text.substring(0, 300)}

Generate a creative prompt for an AI image generator (like DALL-E or Midjourney) that will create a professional, eye-catching token logo. The style should be: crypto, professional, modern, vibrant.

Respond with ONLY the image prompt, no extra text.`;

    try{
      const message = await this.anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 300,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      return message.content[0].text.trim();

    } catch (error) {
      console.error('Error generating image prompt:', error);
      return `A professional crypto token logo for ${tokenMetadata.name}, modern design, vibrant colors, crypto themed`;
    }
  }

  async downloadImage(url, filepath) {
    try {
      const response = await axios({
        method: 'GET',
        url: url,
        responseType: 'arraybuffer'
      });

      fs.writeFileSync(filepath, response.data);
      console.log(`Image downloaded: ${filepath}`);
      return filepath;

    } catch (error) {
      console.error('Error downloading image:', error.message);
      return null;
    }
  }

  async generateImageWithStability(prompt) {
    // Placeholder for Stability AI integration
    // You would need to sign up for Stability AI API and implement this
    console.log('Image generation prompt:', prompt);
    console.log('Note: Stability AI integration needs API key');

    return null;
  }

  async createTokenImage(tweet, tokenMetadata) {
    const imagesDir = './token_images';
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir);
    }

    // Check if tweet has images
    if (tweet.includes && tweet.includes.media) {
      const imageMedia = tweet.includes.media.find(m =>
        m.type === 'photo' && m.url
      );

      if (imageMedia) {
        console.log('Using image from tweet');
        const filename = `${tokenMetadata.symbol}_${Date.now()}.jpg`;
        const filepath = path.join(imagesDir, filename);

        const downloaded = await this.downloadImage(imageMedia.url, filepath);
        if (downloaded) {
          return filepath;
        }
      }
    }

    // If no image in tweet, generate image prompt
    console.log('No image in tweet, would generate new image');
    const imagePrompt = await this.generateImagePrompt(tokenMetadata, tweet);

    console.log('\n--- Image Generation Needed ---');
    console.log('Prompt:', imagePrompt);
    console.log('To enable automatic image generation:');
    console.log('1. Sign up for an AI image generation service (Stability AI, etc.)');
    console.log('2. Add API key to .env');
    console.log('3. Implement the generation method');
    console.log('For now, using placeholder image path\n');

    // For now, return null and handle in main code
    return null;
  }
}

module.exports = AIService;
