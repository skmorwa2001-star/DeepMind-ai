
import os
from dotenv import load_dotenv
from groq import Groq

from ai_assistant.prompts import SYSTEM_PROMPT

# Load environment variables
load_dotenv()

# Check API key
api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("GROQ_API_KEY not found in .env file")

# Initialize Groq client
client = Groq(api_key=api_key)

# Generate AI response
def generate_response(user_prompt):

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ],
        temperature=0.3
    )

    return response.choices[0].message.content



def generate_dataset_insights(eda_results):

    from ai_assistant.insights import prepare_insights

    analysis_data = prepare_insights(eda_results)

    prompt = f"""
    Analyze the following dataset results.

    Generate:
    1. Overall dataset summary.
    2. Important numerical observations.
    3. Categorical observations.
    4. Missing value observations.
    5. Suggestions for further analysis.

    Use only the supplied data. Do not invent values.

    Dataset Results:
    {analysis_data}
    """

    return generate_response(prompt)
