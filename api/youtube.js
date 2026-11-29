module.exports = async function (req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "YouTube API key is missing"
    });
  }

  try {
    const channelParams = new URLSearchParams({
      part: "contentDetails",
      forHandle: "@은혜로운기도원",
      key: apiKey
    });

    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?${channelParams}`
    );

    const channel = await channelResponse.json();

    if (!channelResponse.ok || !channel.items?.length) {
      throw new Error("Channel unavailable");
    }

    const playlistId =
      channel.items[0].contentDetails.relatedPlaylists.uploads;

    const videoParams = new URLSearchParams({
      part: "snippet,contentDetails",
      playlistId: playlistId,
      maxResults: "12",
      key: apiKey
    });

    const videoResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?${videoParams}`
    );

    const data = await videoResponse.json();

    if (!videoResponse.ok) {
      throw new Error("Video request failed");
    }

    const videos = data.items.map(item => ({
      id: item.contentDetails.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails?.medium?.url,
      publishedAt: item.contentDetails.videoPublishedAt
    }));

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=600"
    );

    return res.status(200).json({ videos });

  } catch (error) {
    return res.status(500).json({
      error: "Unable to load YouTube videos"
    });
  }
};
