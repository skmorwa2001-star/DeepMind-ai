
import json
import pandas as pd


def is_identifier_column(column):
    """
    Detect columns that represent IDs or unique identifiers.
    """
    name = str(column).lower().strip()

    identifier_names = [
        "id",
        "student_id",
        "user_id",
        "customer_id",
        "record_id",
        "uuid",
        "key"
    ]

    if name in identifier_names:
        return True

    if name.endswith("_id") or name.endswith(" id"):
        return True

    return False


def is_high_cardinality(series):
    """
    Detect categorical columns where most values are unique.
    """
    total_rows = len(series.dropna())

    if total_rows == 0:
        return True

    unique_values = series.nunique()

    unique_ratio = unique_values / total_rows

    return (
        unique_values > 5
        and unique_ratio >= 0.8
    )


def generate_charts(df):

    charts = []

    # Identify numerical columns
    numerical_columns = df.select_dtypes(
        include=["number"]
    ).columns.tolist()

    # Identify categorical columns
    categorical_columns = df.select_dtypes(
        include=["object", "category"]
    ).columns.tolist()

    # Generate histograms
    for column in numerical_columns:

        # Skip identifier columns
        if is_identifier_column(column):
            continue

        values = (
            df[column]
            .dropna()
            .astype(float)
            .tolist()
        )

        if not values:
            continue

        figure_data = {
            "data": [
                {
                    "x": values
                }
            ]
        }

        charts.append({
            "chart_type": "histogram",
            "column": column,
            "figure": json.dumps(figure_data)
        })

    # Generate categorical bar charts
    for column in categorical_columns:

        # Skip identifier columns
        if is_identifier_column(column):
            continue

        # Skip columns with too many unique values
        if is_high_cardinality(df[column]):
            continue

        counts = df[column].dropna().value_counts()

        if counts.empty:
            continue

        labels = counts.index.astype(str).tolist()
        values = counts.astype(int).tolist()

        figure_data = {
            "data": [
                {
                    "x": labels,
                    "y": values
                }
            ]
        }

        charts.append({
            "chart_type": "bar",
            "column": column,
            "figure": json.dumps(figure_data)
        })

    return charts
