
import re
import pandas as pd


def get_column_summary(df, column):
    if column not in df.columns:
        return {"error": f"Column '{column}' not found"}

    return {
        "column": column,
        "count": int(df[column].count()),
        "unique_values": int(df[column].nunique()),
        "missing_values": int(df[column].isnull().sum())
    }


def get_numerical_summary(df, column):
    if column not in df.select_dtypes(include="number").columns:
        return {"error": f"'{column}' is not a numerical column"}

    return {
        "column": column,
        "average": float(df[column].mean()),
        "maximum": float(df[column].max()),
        "minimum": float(df[column].min()),
        "sum": float(df[column].sum())
    }


def get_highest_record(df, column):
    if column not in df.columns:
        return {"error": f"Column '{column}' not found"}

    if not pd.api.types.is_numeric_dtype(df[column]):
        return {"error": f"'{column}' must be numerical"}

    if df[column].dropna().empty:
        return {"error": f"No valid values in '{column}'"}

    highest_index = df[column].idxmax()
    record = df.loc[highest_index].to_dict()

    return {
        key: None if pd.isna(value) else value
        for key, value in record.items()
    }


def get_lowest_record(df, column):
    if column not in df.columns:
        return {"error": f"Column '{column}' not found"}

    if not pd.api.types.is_numeric_dtype(df[column]):
        return {"error": f"'{column}' must be numerical"}

    if df[column].dropna().empty:
        return {"error": f"No valid values in '{column}'"}

    lowest_index = df[column].idxmin()
    record = df.loc[lowest_index].to_dict()

    return {
        key: None if pd.isna(value) else value
        for key, value in record.items()
    }


# Group-wise analysis with sum, mean, and other aggregations
def get_group_analysis(
    df,
    group_column,
    numerical_column,
    aggregation="sum",
    top_n=None,
    ascending=False
):
    if group_column not in df.columns:
        return {"error": f"Column '{group_column}' not found"}

    if numerical_column not in df.columns:
        return {"error": f"Column '{numerical_column}' not found"}

    if not pd.api.types.is_numeric_dtype(df[numerical_column]):
        return {"error": f"'{numerical_column}' must be numerical"}

    if aggregation not in ["sum", "mean", "max", "min", "count"]:
        return {"error": "Unsupported aggregation"}

    grouped = (
        df.groupby(group_column)[numerical_column]
        .agg(aggregation)
        .dropna()
        .sort_values(ascending=ascending)
    )

    if top_n is not None:
        grouped = grouped.head(top_n)

    results = [
        {
            "group": str(group),
            "value": round(float(value), 2)
        }
        for group, value in grouped.items()
    ]

    return {
        "group_column": group_column,
        "numerical_column": numerical_column,
        "aggregation": aggregation,
        "results": results
    }


def answer_data_question(df, question):

    question = question.lower()

    numerical_columns = df.select_dtypes(
        include="number"
    ).columns.tolist()

    # Find a numerical column from the user's question
    def find_metric_column():

        metric_aliases = {
            "sales": ["sales", "revenue", "turnover"],
            "profit": ["profit", "earnings"],
            "quantity": ["quantity", "qty", "units"],
            "marks": ["marks", "score", "scores", "grade"],
            "discount": ["discount"],
            "age": ["age"],
            "fare": ["fare"]
        }

        for column in numerical_columns:
            column_name = column.lower().replace("_", " ").strip()

            if column_name in question:
                return column

        for metric, aliases in metric_aliases.items():
            if any(alias in question for alias in aliases):
                for column in numerical_columns:
                    column_name = column.lower().replace("_", " ").strip()

                    if metric in column_name or any(
                        alias in column_name for alias in aliases
                    ):
                        return column

        return None

    # Find grouping column
    def find_group_column():

        group_aliases = {
            "category": ["category"],
            "region": ["region"],
            "product": ["product name", "product"],
            "segment": ["segment"],
            "state": ["state"],
            "city": ["city"],
            "sub-category": ["sub-category", "subcategory"],
            "ship mode": ["ship mode", "shipmode"]
        }

        for group_type, aliases in group_aliases.items():

            if not any(alias in question for alias in aliases):
                continue

            for alias in aliases:
                for column in df.columns:
                    normalized = str(column).lower().replace("_", " ").strip()

                    if normalized == alias:
                        return column

            # Fallback for columns with longer names
            for alias in aliases:
                for column in df.columns:
                    normalized = str(column).lower().replace("_", " ").strip()

                    if alias in normalized:
                        return column

        return None

    # Detect aggregation questions
    group_column = find_group_column()
    metric_column = find_metric_column()

    if group_column and metric_column:

        aggregation = "mean" if any(
            word in question for word in ["average", "mean"]
        ) else "sum"

        top_match = re.search(r"top\s+(\d+)", question)

        top_n = int(top_match.group(1)) if top_match else None

        wants_highest = any(
            word in question
            for word in ["highest", "maximum", "most", "top", "best"]
        )

        wants_lowest = any(
            word in question
            for word in ["lowest", "minimum", "least", "worst"]
        )

        # Return the highest or lowest group when requested
        if wants_highest and top_n is None:
            top_n = 1

        elif wants_lowest and top_n is None:
            top_n = 1

        ascending = wants_lowest and not wants_highest

        return get_group_analysis(
            df,
            group_column,
            metric_column,
            aggregation=aggregation,
            top_n=top_n,
            ascending=ascending
        )

    # Existing individual-record questions
    if any(word in question for word in ["highest", "maximum", "top"]):
        for column in numerical_columns:
            if column.lower() in question:
                return get_highest_record(df, column)

    if any(word in question for word in ["lowest", "minimum"]):
        for column in numerical_columns:
            if column.lower() in question:
                return get_lowest_record(df, column)

    if "average" in question or "mean" in question:
        for column in numerical_columns:
            if column.lower() in question:
                return get_numerical_summary(df, column)

    if "missing" in question:
        return {
            "missing_values": {
                key: int(value)
                for key, value in df.isnull().sum().to_dict().items()
            }
        }

    if "duplicate" in question:
        return {"duplicate_rows": int(df.duplicated().sum())}

    if "how many rows" in question:
        return {"total_rows": len(df)}

    if "how many columns" in question:
        return {"total_columns": len(df.columns)}

    return {
        "message": "Question not understood. Please mention an operation, metric, and grouping column where applicable."
    }
