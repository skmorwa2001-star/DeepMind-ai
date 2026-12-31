import pandas as pd
import pytest

from data_engine.query_engine import answer_data_question as ask


@pytest.fixture
def df():
    return pd.DataFrame({
        "name": ["Asha", "Ben", "Chen"],
        "marks": [90, 45, 70],
        "age": [20, 21, 22],
        "region": ["North", "South", "North"],
        "sales": [100, 300, 50],
    })


@pytest.mark.parametrize("question, column", [
    ("average sales by region", "sales"),
    ("average score by region", "marks"),
])
def test_group_metric(df, question, column):
    assert ask(df, question)["numerical_column"] == column


def test_average_score(df):
    assert ask(df, "average score")["column"] == "marks"


def test_unknown_column(df):
    assert "message" in ask(df, "what is the average percentage")


def test_count_by_region(df):
    result = ask(df, "count of sales by region")
    assert result["results"][0] == {"group": "North", "value": 2}


def test_total(df):
    assert ask(df, "total sales")["sum"] == 450


def test_lowest_score(df):
    assert ask(df, "Who got the lowest score?")["name"] == "Ben"


def test_filter(df):
    assert ask(df, "total sales in North")["sum"] == 150


def test_most_sales(df):
    assert ask(df, "which region has the most sales")["results"][0]["group"] == "South"
