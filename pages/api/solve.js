// API route for Gemini AI problem solving
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { problem } = req.body;

  if (!problem) {
    return res.status(400).json({ error: 'Problem is required' });
  }

  try {
    const GOOGLE_AI_API_KEY = process.env.GOOGLE_AI_API_KEY || 'AIzaSyBJ4MehSyxKHkQyl_Gg92r9P1J8REstAX0';
    
    // Try real Gemini API call first
    try {
      const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GOOGLE_AI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an expert tutor. Break down this problem into 3-4 clear teaching steps. For each step, provide:
              1. caption: What you would say to explain this step (conversational, teaching tone)
              2. latex: The mathematical notation using LaTeX
              3. handwrite: Simple text version for handwriting animation
              4. pauseMs: How long to pause (2000-4000ms)
              
              Problem: ${problem}
              
              Return ONLY a JSON array of steps in this exact format:
              [{"caption":"...","latex":"...","handwrite":"...","pauseMs":3000}]`
            }]
          }]
        })
      });

      if (geminiResponse.ok) {
        const data = await geminiResponse.json();
        const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (content) {
          // Try to parse the JSON response
          try {
            const jsonMatch = content.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
              const steps = JSON.parse(jsonMatch[0]);
              return res.status(200).json({
                success: true,
                steps: steps,
                source: 'gemini'
              });
            }
          } catch (parseError) {
            console.log('Failed to parse Gemini response, using mock data');
          }
        }
      }
    } catch (apiError) {
      console.log('Gemini API error, using mock data:', apiError.message);
    }
    
    // Fallback to mock data
    const mockResponse = getMockSolution(problem);
    
    res.status(200).json({
      success: true,
      steps: mockResponse,
      source: 'mock'
    });
  } catch (error) {
    console.error('Error solving problem:', error);
    res.status(500).json({ 
      error: 'Failed to solve problem',
      details: error.message 
    });
  }
}

// Mock solution generator for demo
function getMockSolution(problem) {
  // Default integration problem: ∫ x² dx
  if (problem.includes('∫') && problem.includes('x²')) {
    return [
      {
        caption: "Let's solve this integral step by step. We have the integral of x squared with respect to x.",
        latex: "\\int x^2 \\, dx",
        handwrite: "∫ x² dx",
        pauseMs: 2000
      },
      {
        caption: "Using the power rule for integration, we increase the exponent by 1 and divide by the new exponent.",
        latex: "\\frac{x^{2+1}}{2+1} + C",
        handwrite: "= x^(2+1)/(2+1) + C",
        pauseMs: 3000
      },
      {
        caption: "Simplifying the exponent: 2 plus 1 equals 3.",
        latex: "\\frac{x^3}{3} + C",
        handwrite: "= x³/3 + C",
        pauseMs: 2500
      },
      {
        caption: "Therefore, the integral of x squared is x cubed over 3 plus the constant of integration.",
        latex: "\\int x^2 \\, dx = \\frac{x^3}{3} + C",
        handwrite: "∫ x² dx = x³/3 + C",
        pauseMs: 3500
      }
    ];
  }

  // Derivative problem
  if (problem.includes('d/dx') || problem.includes('derivative')) {
    return [
      {
        caption: "Let's find the derivative of this function using the power rule.",
        latex: "\\frac{d}{dx}[x^3]",
        handwrite: "d/dx[x³]",
        pauseMs: 2000
      },
      {
        caption: "The power rule states that the derivative of x to the n is n times x to the n minus 1.",
        latex: "3x^{3-1}",
        handwrite: "= 3x^(3-1)",
        pauseMs: 3000
      },
      {
        caption: "Simplifying the exponent gives us 3x squared.",
        latex: "3x^2",
        handwrite: "= 3x²",
        pauseMs: 2000
      }
    ];
  }

  // Generic math problem
  return [
    {
      caption: "I'll help you solve this step by step. Let me break down the problem.",
      latex: problem,
      handwrite: problem,
      pauseMs: 2000
    },
    {
      caption: "First, let's identify what we're working with and what we need to find.",
      latex: "\\text{Given: } " + problem,
      handwrite: "Given: " + problem,
      pauseMs: 3000
    },
    {
      caption: "Now I'll work through the solution systematically.",
      latex: "\\text{Solution steps will appear here}",
      handwrite: "Solution: ...",
      pauseMs: 2500
    }
  ];
}


