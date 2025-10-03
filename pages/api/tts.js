// API route for ElevenLabs text-to-speech
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, voice_id = 'default' } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    // TODO: Replace with actual ElevenLabs API call
    // For now, return mock response
    
    const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || 'sk_8095f080482064e507418db0a2ff0cef0837f809c38fa235';
    
    if (!ELEVENLABS_API_KEY) {
      console.warn('ElevenLabs API key not found, using mock response');
      return res.status(200).json({
        success: true,
        audio_url: '/api/mock-audio', // Mock audio endpoint
        message: 'Mock TTS response - API key needed for real audio'
      });
    }

    // Real ElevenLabs API call with your API key
    const voiceId = voice_id || 'pNInz6obpgDQGcFmaJgB'; // Default voice
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.5
        }
      })
    });

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status}`);
    }

    const audioBuffer = await response.arrayBuffer();
    
    // Return audio as base64 for client-side playback
    const base64Audio = Buffer.from(audioBuffer).toString('base64');
    
    res.status(200).json({
      success: true,
      audio_data: base64Audio,
      content_type: 'audio/mpeg'
    });

  } catch (error) {
    console.error('Error generating TTS:', error);
    res.status(500).json({ 
      error: 'Failed to generate speech',
      details: error.message 
    });
  }
}

// Mock audio endpoint for demo
export async function mockAudioHandler(req, res) {
  // Return a short silence audio file for demo purposes
  const silenceBase64 = 'UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  
  res.setHeader('Content-Type', 'audio/wav');
  res.status(200).send(Buffer.from(silenceBase64, 'base64'));
}


