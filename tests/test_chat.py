import pandas as pd
from ai_assistant.chat import chat_with_dataset

df = pd.read_csv("students.csv")

questions = [
    "Who scored the highest marks?",
    "Who got the lowest score?",
    "What is the average marks?"
]

for question in questions:
    print("\nQuestion:", question)

    answer = chat_with_dataset(df, question)

    print("DataMind-AI:", answer)