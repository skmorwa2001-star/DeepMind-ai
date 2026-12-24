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


def get_group_analysis(df, group_column, numerical_column):
    if group_column not in df.columns:
        return {"error": f"Column '{group_column}' not found"}

    if numerical_column not in df.columns:
        return {"error": f"Column '{numerical_column}' not found"}

    if not pd.api.types.is_numeric_dtype(df[numerical_column]):
        return {"error": f"'{numerical_column}' must be numerical"}

    result = (
        df.groupby(group_column)[numerical_column]
        .mean()
        .dropna()
        .round(2)
        .to_dict()
    )

    return {
        "group_column": group_column,
        "numerical_column": numerical_column,
        "average_by_group": result
    }



def answer_data_question(df, question):
    question = question.lower()

    numerical_columns = df.select_dtypes(
        include="number"
    ).columns.tolist()

    aliases = {
        "marks": ["score", "scores", "grade"],
        "attendance": ["attended", "present"]
    }

    def column_matches(column):
        if column.lower() in question:
            return True

        column_aliases = aliases.get(column.lower(), [])

        return any(alias in question for alias in column_aliases)

    if any(word in question for word in ["highest", "maximum", "top"]):
        for column in numerical_columns:
            if column_matches(column):
                return get_highest_record(df, column)

    if any(word in question for word in ["lowest", "minimum"]):
        for column in numerical_columns:
            if column_matches(column):
                return get_lowest_record(df, column)

    if "average" in question or "mean" in question:
        for column in numerical_columns:
            if column_matches(column):
                return get_numerical_summary(df, column)

    if "missing" in question:
        return {"missing_values": df.isnull().sum().to_dict()}

    if "duplicate" in question:
        return {"duplicate_rows": int(df.duplicated().sum())}

    if "how many rows" in question:
        return {"total_rows": len(df)}

    if "how many columns" in question:
        return {"total_columns": len(df.columns)}

    return {
        "message": "Question not understood. Please mention an operation and column."
    }
