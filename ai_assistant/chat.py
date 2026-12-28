
import json

from ai_assistant.assistant import generate_response
from ai_assistant.insights import prepare_insights
from data_engine.eda import perform_eda
from data_engine.query_engine import answer_data_question


def chat_with_dataset(df, question):

    # Generate dataset analysis
    eda_results = perform_eda(df)
    dataset_context = prepare_insights(eda_results)

    # Calculate answer using Pandas
    query_result = answer_data_question(df, question)

    calculated_result = json.dumps(
        query_result,
        indent=2,
        default=str
    )

    prompt = f"""
You are DataMind-AI, an intelligent data analysis chatbot.

DATASET ANALYSIS:
{dataset_context}

CALCULATED QUERY RESULT:
{calculated_result}

USER QUESTION:
{question}

INSTRUCTIONS:
1. Explain the calculated result in simple language.
2. Treat the calculated query result as the source of truth.
3. Never invent values, statistics, or calculations.
4. If results contain a group column and numerical column,
   explain the aggregation clearly.
5. If results contain multiple groups, present them in a
   readable table.
6. If the result contains an error or says the question
   is not understood, explain that clearly.
7. Never claim that a single record represents the
   entire dataset.
8. Keep answers concise and useful.
"""

    return generate_response(prompt)
