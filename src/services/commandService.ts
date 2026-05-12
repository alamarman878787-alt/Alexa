export function processCommand(command: string): {
  action: string;
  url?: string;
  isBrowserAction: boolean;
} {
  const lowerCmd = command.toLowerCase().trim();

  // General Browsing: "Open [website name]"
  const openMatch = lowerCmd.match(/^open\s+(.+)$/);
  if (
    openMatch &&
    !lowerCmd.includes("youtube") &&
    !lowerCmd.includes("spotify")
  ) {
    let website = openMatch[1].trim().replace(/\s+/g, "");
    if (!website.includes(".")) {
      website += ".com";
    }
    return {
      action: `Opening ${openMatch[1]} for you, ugh.`,
      url: `https://www.${website}`,
      isBrowserAction: true,
    };
  }

  // Media Search: "Play/Search [song/video] on YouTube" (English & Hindi/Hinglish)
  // More aggressive patterns to catch conversational Hindi like "YouTube mein jaakar search karo"
  const ytRegex = [
    /^play\s+(.+?)\s+on\s+youtube$/,
    /^search\s+(.+?)\s+on\s+youtube$/,
    /youtube\s+(?:par|mein|me|pe)\s+(?:jaakar\s+)?(?:search\s+)?(.+?)\s+(?:search\s+)?(?:karo|karoge|dikhao|bajao)/,
    /search\s+(.+?)\s+on\s+youtube/i,
    /youtube\s+par\s+(.+)/i,
    /(.+)\s+on\s+youtube/i
  ];

  for (const regex of ytRegex) {
    const match = lowerCmd.match(regex);
    if (match) {
      const query = encodeURIComponent(match[1].trim());
      return {
        action: `Searching for ${match[1]} on YouTube. Chalte hain...`,
        url: `https://www.youtube.com/results?search_query=${query}`,
        isBrowserAction: true,
      };
    }
  }

  // Media Search: "Search [query] on Spotify"
  const spotifyMatch = lowerCmd.match(/^search\s+(.+?)\s+on\s+spotify$/);
  if (spotifyMatch) {
    const query = encodeURIComponent(spotifyMatch[1].trim());
    return {
      action: `Searching ${spotifyMatch[1]} on Spotify. Hope it's a banger.`,
      url: `https://open.spotify.com/search/${query}`,
      isBrowserAction: true,
    };
  }

  // WhatsApp Web: "Send a WhatsApp message to [number] saying [message]"
  const waMatch = lowerCmd.match(
    /^send\s+a\s+whatsapp\s+message\s+to\s+([\d\+\s]+)\s+saying\s+(.+)$/,
  );
  if (waMatch) {
    const number = waMatch[1].replace(/\s+/g, "");
    const message = encodeURIComponent(waMatch[2].trim());
    return {
      action: `Sending your message. Let's hope they reply, Arman.`,
      url: `https://web.whatsapp.com/send?phone=${number}&text=${message}`,
      isBrowserAction: true,
    };
  }

  return { action: "", isBrowserAction: false };
}
