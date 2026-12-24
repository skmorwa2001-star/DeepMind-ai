from ai_assistant.assistant import generate_response
from ai_assistant.insights import prepare_insights
from data_engine.eda import perform_eda


def chat_with_dataset(df, question):
    # Generate dataset analysis
    eda_results = perform_eda(df)

    # Prepare verified dataset context
    dataset_context = prepare_insights(eda_results)

    prompt = f"""
    You are DataMind-AI, a data analysis chatbot.

    Answer the user's question using only the
    provided dataset analysis.

    Dataset Analysis:
    {dataset_context}

    User Question:
    {question}

    Rules:
    1. Never invent statistics.
    2. If the answer is unavailable, say so clearly.
    3. Explain in simple language.
    """

    return generate_response(prompt)