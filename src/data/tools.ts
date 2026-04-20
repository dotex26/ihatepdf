export const TOOLS_CSV = `Category,Tool Name,Description
Core,Website Uptime Monitor,Track the status and response time of any website globally.
Core,API Endpoint Checker,Test REST/GraphQL API endpoints with custom headers and payloads.
Core,SSL Certificate Expiry Checker,Verify SSL/TLS certificate validity and expiration dates.
Core,Where is my IP,Check your public IP address and exact geo-location instantly.
Core,Internet Speed Tester,Test download speed, upload speed, and real-time ping latency.
Core,Web Page Speed Test,Analyze SEO and loading latency with Google PageSpeed subroutines.
Core,Resume Score Tool,Upload your resume to our AI-powered ATS screening node for an instant score.
Core,SEO Score Checker,Analyze metadata and organic structure to grade any given website matrix.
PDF,Merge PDF,Combine multiple PDF files into one.
PDF,Split PDF,Separate a PDF into multiple files by page.
PDF,Compress PDF,Reduce the file size of your PDF.
PDF,PDF to Word,Convert PDF to editable DOCX.
PDF,PDF to Excel,Extract tables from PDF to XLSX.
PDF,PDF to PPT,Convert PDF pages into PowerPoint slides.
PDF,Word to PDF,Convert DOCX/DOC to PDF.
PDF,Excel to PDF,Convert XLSX/XLS to PDF.
PDF,PPT to PDF,Convert PowerPoint to PDF.
PDF,PDF to Image,Extract PDF pages as JPG/PNG.
PDF,Image to PDF,Convert images to a PDF document.
PDF,Edit PDF,"Add text, highlights, and shapes to PDF."
PDF,Sign PDF,Add your electronic signature to a PDF.
PDF,Protect PDF,Encrypt PDF with a password.
PDF,Unlock PDF,Remove password protection from PDF.
PDF,Rotate PDF,Rotate PDF pages clockwise or counter-clockwise.
PDF,Add Watermark,Apply text or image watermark to PDF.
PDF,Page Numbers,Insert page numbers into your PDF.
PDF,OCR PDF,Convert scanned PDFs into searchable text.
PDF,Repair PDF,Fix and recover data from corrupted PDFs.
Image,Background Remover,Remove image background using AI.
Image,Image Converter,"Convert between JPG, PNG, WEBP, HEIC, etc."
Image,Image Compressor,Reduce file size while keeping quality.
Image,Image Resizer,Change width and height of an image.
Image,Image Cropper,Trim edges or crop to specific ratios.
Image,Add Text to Image,Overlay text on images.
Image,Photo Filters,"Apply Grayscale, Sepia, and other filters."
Image,Blur Image,Blur parts of or the whole image.
Image,EXIF Data Remover,Remove metadata for privacy.
Image,Color Picker,Get HEX/RGB codes from any pixel.
Image,SVG Optimizer,Clean up and minify SVG code.
Image,Favicon Generator,Create browser icons from images.
Image,Image Upscaler,Increase resolution using AI.
Image,Meme Generator,Create custom memes with captions.
Image,QR Code Generator,Convert URLs or text to QR codes.
Image,QR Code Scanner,Read QR codes from images or camera.
Image,Rotate Image,Rotate or flip images.
Image,Grayscale Converter,Turn any color image to black and white.
Image,WEBP to JPG,Convert WEBP images to JPG.
Image,PNG to JPG,Convert PNG to JPG.
Image,HEIC to JPG,Convert iPhone HEIC photos to JPG.
Image,Watermark Image,Protect images with a logo or text.
Image,Image to Text,Extract text from images (OCR).
Image,Brightness/Contrast,Adjust image light and depth.
Image,Circle Crop,Crop your image into a circle.
Audio,Audio Converter,"Convert between MP3, WAV, OGG, FLAC."
Audio,Audio Trimmer,Cut specific parts of an audio file.
Audio,Audio Merger,Join multiple audio files into one.
Audio,Volume Booster,Increase or decrease audio volume.
Audio,Speed Changer,Adjust audio playback speed.
Audio,Audio Reverser,Play audio backwards.
Audio,Audio Splitter,Divide a large audio file into segments.
Audio,ID3 Tag Editor,Edit music metadata like artist and album.
Audio,Vocal Remover,Separate vocals from music.
Audio,Voice Recorder,Record high-quality audio in browser.
Audio,Text to Speech,Convert written text to AI voice.
Audio,Audio Bitrate Changer,Change audio quality (kbps).
Audio,WAV to MP3,Specific converter for high-quality audio.
Audio,M4A to MP3,Convert Apple audio files to MP3.
Audio,Silence Remover,Trim silence from audio files.
Video,Video Converter,"Convert MP4, MOV, AVI, MKV, etc."
Video,Video to GIF,Convert video clips to animated GIFs.
Video,Video Trimmer,Cut and trim video segments.
Video,Mute Video,Remove the audio track from a video.
Video,Video Compressor,Make video files smaller for sharing.
Video,Video Resizer,Change aspect ratio for TikTok/Reels.
Video,Add Music to Video,Overlay a new audio track on video.
Video,Video to MP3,Extract audio from any video file.
Video,Rotate Video,Fix vertical or sideways videos.
Video,Video Speed,Create slow-motion or time-lapse videos.
Video,Add Subtitles,Hardcode subtitles to a video file.
Video,Screen Recorder,Record your screen and save as video.
Video,Video Merger,Combine multiple video clips.
Video,Video Mirror,Flip video horizontally or vertically.
Video,Video Watermark,Add logo overlay to your videos.
Developer,JSON Formatter,Beautify or minify JSON code.
Developer,JSON to TypeScript,Convert JSON objects to TS interfaces.
Developer,Base64 Encoder,Encode text or files to Base64.
Developer,Base64 Decoder,Decode Base64 strings back to text.
Developer,Regex Tester,Test regular expressions with highlights.
Developer,Crontab Generator,Generate cron schedules easily.
Developer,JWT Debugger,Decode and verify JWT tokens.
Developer,HTML Minifier,Shrink HTML code size.
Developer,CSS Minifier,Shrink CSS code size.
Developer,JS Minifier,Shrink JavaScript code size.
Developer,SQL Formatter,Make SQL queries readable.
Developer,YAML to JSON,Convert YAML data to JSON format.
Developer,JSON to YAML,Convert JSON data to YAML format.
Developer,Diff Checker,Compare two files for differences.
Developer,UUID Generator,Generate unique v4 identifiers.
Developer,Lorem Ipsum,Generate placeholder dummy text.
Developer,HTML Entity Encoder,Convert characters to HTML entities.
Developer,URL Encoder,Safe encode URL parameters.
Developer,URL Decoder,Decode URL encoded strings.
Developer,Markdown Preview,Write and preview Markdown live.
Developer,Git Cheat Sheet,Reference for common Git commands.
Developer,Hash Generator,"Generate MD5, SHA1, SHA256 hashes."
Developer,XML Formatter,Beautify XML data structure.
Developer,JavaScript Runner,Execute JS code in a sandbox.
Developer,CSS Flexbox Gen,Visually generate Flexbox CSS.
Finance,Currency Exchanger,Live conversion between 150+ currencies.
Finance,Gold Price Tracker,Real-time spot price of gold (XAU).
Finance,Silver Price Tracker,Real-time spot price of silver (XAG).
Finance,Platinum Tracker,Real-time spot price of platinum.
Finance,Crypto Converter,Convert BTC/ETH to fiat currencies.
Finance,Compound Interest,Calculate long-term investment growth.
Finance,Invoice Generator,Create and download PDF invoices.
Finance,Salary Calculator,Break down annual pay to hourly/daily.
Finance,Mortgage Calculator,Estimate monthly house payments.
Finance,VAT/Tax Calculator,Calculate taxes based on percentage.
Finance,Stock P/L Tool,Calculate profit/loss on stock trades.
Finance,Inflation Calculator,Adjust money value across years.
Finance,Loan Amortization,Full schedule of loan repayments.
Finance,Savings Goal,Calculate time to save for a goal.
Finance,Tip Calculator,Split bills and calculate tips.
Fitness,BMI Calculator,Body Mass Index based on height/weight.
Fitness,TDEE Calculator,Total Daily Energy Expenditure.
Fitness,Macro Splitter,"Protein, Carb, and Fat distribution."
Fitness,1-Rep Max,Predict maximum lifting capacity.
Fitness,Plate Loader,Calculate barbell plate configuration.
Fitness,Interval Timer,Custom timer for HIIT/Tabata.
Fitness,Body Fat %,Estimate body fat using Navy method.
Fitness,Hydration Tracker,Daily water intake recommendations.
Fitness,Ideal Weight,Calculated healthy weight range.
Fitness,Calorie Burner,Estimate calories burned per activity.
Fitness,Step to KM,Convert walking steps to distance.
Fitness,BMR Calculator,Basal Metabolic Rate estimation.
Lifestyle,Love Calculator,Compatibility percentage tool.
Lifestyle,Pick-up Lines,AI-generated conversation starters.
Lifestyle,Gift Idea Gen,Personality-based gift suggestions.
Lifestyle,Anniversary Count,Days since/until important dates.
Lifestyle,IG Caption Gen,Captions for social media posts.
Lifestyle,Date Randomizer,Creative ideas for date nights.
Lifestyle,Wedding Planner,Basic checklist and budget tool.
Lifestyle,Baby Name Finder,Browse names with meanings.
Lifestyle,Daily Horoscope,Zodiac sign predictions.
Lifestyle,Bucket List,Create and track personal goals.
Lifestyle,Resolution Tracker,Monitor New Year goals.
Lifestyle,Mood Tracker,Log and visualize daily emotions.
Lifestyle,Random Choice,Spin the wheel for decisions.
Lifestyle,Fact of the Day,Random interesting facts.
Lifestyle,Quote Generator,Daily motivational quotes.
Network,IP Address Info,Show public IP and location.
Network,Ping Test,Check server response time.
Network,DNS Lookup,View all DNS records for a domain.
Network,Port Scanner,Identify open ports on a host.
Network,Subnet Calculator,IP subnetting and range tool.
Network,WiFi QR Maker,Create QR codes for WiFi access.
Network,MAC Lookup,Identify device manufacturer.
Network,Speed Test,Basic internet speed assessment.
Network,Password Gen,"Secure, random password creation."
Network,Whois Lookup,Check domain registration details.
Network,SSL Checker,Verify SSL certificate validity.
Network,Proxy Checker,Test if a proxy is working.
Network,User Agent Info,Display browser user agent string.
Network,Reverse IP,Find domains hosted on an IP.
Network,Base64 Image,Convert images to Base64 data URI.
Writing,Word Counter,"Count characters, words, and lines."
Writing,Summarizer,AI-powered text summarization.
Writing,Plagiarism Check,Basic text matching analysis.
Writing,GPA Calculator,Calculate academic averages.
Writing,Citation Gen,"APA, MLA, Chicago formatting."
Writing,Case Converter,"UPPER, lower, Title Case."
Writing,Handwriting Tool,Text to realistic handwriting image.
Writing,Readability Score,Flesch-Kincaid score analysis.
Writing,Grammar Check,Basic syntax and spell check.
Writing,Text Rephraser,AI alternative wording tool.
Writing,Title Generator,Catchy headlines for blogs.
Writing,Poetry Gen,AI rhyming and verse helper.
Writing,Anagram Finder,Find words from scrambled letters.
Writing,Reverse Text,Flip text strings backwards.
Writing,Character Count,Limit checker for Twitter/SMS.
Utility,Unit Converter,"Length, Weight, Volume, Area."
Utility,Temp Converter,"Celsius, Fahrenheit, Kelvin."
Utility,Timezone Conv,Global time comparison.
Utility,Binary to Text,Convert binary code to ASCII.
Utility,Text to Binary,Convert text to binary code.
Utility,Hex to Decimal,Numeric base conversion.
Utility,Arabic to Roman,Convert numbers to Roman numerals.
Utility,Unix Timestamp,Current time to Unix epoch.
Utility,Stopwatch,Precision time measurement.
Utility,Percentage Calc,Quick math for percentages.
Utility,Scientific Calc,Full browser-based calculator.
Utility,Meters to Feet,Common distance conversion.
Utility,KG to Pounds,Common weight conversion.
Utility,Number to Word,Spell out numbers (e.g. 100 to One Hundred).
Utility,Roman to Arabic,Convert Roman numerals back to numbers.
Utility,Aspect Ratio,Calculate width/height ratios.
Utility,Age Calculator,Precise age in years/months/days.
Utility,Day of Week,Find the day for any date.
SEO,Keyword Suggest,Get Google search suggestions.
SEO,SERP Checker,Preview Google search results.
SEO,Robots.txt Gen,Generate search engine instructions.
SEO,Sitemap Gen,Create XML sitemaps for sites.
SEO,Meta Tag Gen,Create SEO title and description tags.
SEO,Slug Generator,Make URL-friendly text strings.
SEO,Backlink Check,Basic link profile analysis.
SEO,Keyword Density,Check word frequency in articles.
SEO,Open Graph Gen,Generate tags for FB/LinkedIn.
SEO,Twitter Card Gen,Generate tags for X/Twitter.
Misc,Barcode Gen,Create standard EAN/UPC barcodes.
Misc,Color Palette,Generate harmonious color schemes.
Misc,Morse Code,Translate text to Morse audio/visual.
Misc,Braille Trans,Convert text to Braille patterns.
Misc,Zodiac Finder,Find sign based on birthday.
Misc,Wheel Spinner,Random decision making tool.
Misc,Coin Flip,Simple heads or tails simulation.
Misc,Dice Roller,Virtual D6 or multi-sided dice.
Misc,Sorting Tool,Sort lists alphabetically or numerically.
Misc,Duplicate Rem,Strip duplicate lines from text.`;

export interface Category {
  id: string;
  name: string;
  iconName?: string;
}

export interface ToolItem {
  id: string;
  categoryId: string;
  category: string;
  name: string;
  description: string;
  iconName?: string;
}

const makeSlug = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const parseCSV = (csv: string): ToolItem[] => {
  const lines = csv.replace(/\r/g, '').split('\n').filter(Boolean).slice(1);
  return lines.map(line => {
    let category = '';
    let name = '';
    let description = '';

    const firstComma = line.indexOf(',');
    const secondComma = line.indexOf(',', firstComma + 1);

    if (firstComma > -1 && secondComma > -1) {
      category = line.substring(0, firstComma);
      name = line.substring(firstComma + 1, secondComma);
      description = line.substring(secondComma + 1);
      
      if (description.startsWith('"') && description.endsWith('"')) {
        description = description.substring(1, description.length - 1);
      }
    } else {
       // fallback
       const parts = line.split(',');
       category = parts[0] || '';
       name = parts[1] || '';
       description = parts.slice(2).join(',').replace(/^"|"$/g, '');
    }

    return {
      id: makeSlug(name),
      categoryId: makeSlug(category),
      category,
      name,
      description
    };
  });
};

export const TOOLS: ToolItem[] = parseCSV(TOOLS_CSV);

export const CATEGORIES: Category[] = Array.from(new Set(TOOLS.map(t => t.category)))
  .map(cat => ({
    id: makeSlug(cat),
    name: cat
  }))
  .sort((a, b) => {
    if (a.id === 'core') return -1;
    if (b.id === 'core') return 1;
    return a.name.localeCompare(b.name);
  });
