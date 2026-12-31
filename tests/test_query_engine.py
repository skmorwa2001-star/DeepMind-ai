import pandas as pd

from data_engine.query_engine import answer_data_question

df = pd.read_csv("students.csv")

print(answer_data_question(df, "Who scored the highest marks?"))
print(answer_data_question(df, "Who got the lowest score?"))
print(answer_data_question(df, "What is the average marks?"))