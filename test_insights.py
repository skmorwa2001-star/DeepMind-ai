
from data_engine.eda import perform_eda
from ai_assistant.assistant import generate_dataset_insights
import pandas as pd

df = pd.read_csv("C:/Users/skmor/DeepMind-ai/uploads/student.csv")

eda_results = perform_eda(df)

insights = generate_dataset_insights(eda_results)

print("\nDataMind-AI Insights:\n")
print(insights)
