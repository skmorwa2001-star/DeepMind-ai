
import plotly.express as px


def generate_charts(df):

    charts = []

    # Numerical columns
    numerical_columns = df.select_dtypes(
        include=["number"]
    ).columns.tolist()

    # Categorical columns
    categorical_columns = df.select_dtypes(
        include=["object", "category"]
    ).columns.tolist()

    # Histogram for numerical columns
    for column in numerical_columns:

        fig = px.histogram(
            df,
            x=column,
            title=f"Distribution of {column}"
        )

        charts.append({
            "chart_type": "histogram",
            "column": column,
            "figure": fig.to_json()
        })

    # Bar chart for categorical columns
    for column in categorical_columns:

        counts = df[column].value_counts().reset_index()
        counts.columns = [column, "count"]

        fig = px.bar(
            counts,
            x=column,
            y="count",
            title=f"Count of {column}"
        )

        charts.append({
            "chart_type": "bar",
            "column": column,
            "figure": fig.to_json()
        })

    return charts
