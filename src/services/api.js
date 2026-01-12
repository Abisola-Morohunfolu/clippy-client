const API_BASE_URL = import.meta.env.VITE_API_URL

export const createClip = async ({ videoUrl, start, end }) => {
  const response = await fetch(`${API_BASE_URL}/clips/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      video_url: videoUrl,
      ...(start && { start }),
      ...(end && { end }),
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create clip');
  }

  return data;
};

export const getClipDownloadUrl = (fileName) => {
  return `${API_BASE_URL}/clips/${fileName}`;
};
