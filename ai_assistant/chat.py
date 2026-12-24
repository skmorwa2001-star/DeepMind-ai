
from ai_assistant.assistant import generate_response
from ai_assistant.insights import prepare_insights
from data_engine.eda import perform_eda
from data_engine.query_engine import answer_data_question


def chat_with_dataset(df, question):

    # Generate EDA summary
    eda_results = perform_eda(df)
    dataset_context = prepare_insights(eda_results)

    # Calculate actual answer using Pandas
    query_result = answer_data_question(df, question)

    prompt = f"""
    You are DataMind-AI, an intelligent data analysis chatbot.

    Dataset Analysis:
    {dataset_context}

    Calculated Query Result:
    {query_result}

    User Question:
    {question}

    Instructions:
    1. Explain the calculated result in simple language.
    2. Use the calculated result as the source of truth.
    3. Never invent values or statistics.
    4. If the query result says the question is not understood,
       explain that clearly.
    """

    return generate_response(prompt)
