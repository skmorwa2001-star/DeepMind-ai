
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


ALIASES = {
    "sales": ["sales", "revenue", "turnover"],
    "profit": ["profit", "earnings"],
    "quantity": ["quantity", "qty", "units"],
    "marks": ["marks", "score", "grade"],
    "ship mode": ["ship mode", "shipmode"],
    "sub category": ["sub category", "subcategory"],
}


def normalize(text):
    return " ".join(str(text).lower().replace("_", " ").replace("-", " ").split())


def has(text, *phrases):
    """Whole-word match, so 'age' does not match 'average'."""
    for phrase in phrases:
        forms = [re.escape(phrase) + "(?:s|es)?"]
        if phrase.endswith("y"):
            forms.append(re.escape(phrase[:-1]) + "ies")
        if re.search(rf"(?<!\w)(?:{'|'.join(forms)})(?!\w)", text):
            return True
    return False


def find_column(question, columns):
    """Longest column name first, so 'sub category' beats 'category'."""
    ordered = sorted(columns, key=lambda c: len(normalize(c)), reverse=True)

    for column in ordered:
        if has(question, normalize(column)):
            return column

    for column in ordered:
        name = normalize(column)
        for key, words in ALIASES.items():
            if (has(name, key, *words)) and has(question, *words):
                return column

    # 'product' should find 'Product Name'
    for column in ordered:
        name = normalize(column)
        if name.endswith(" name") and has(question, name[:-5]):
            return column

    return None


def find_filters(question, df, columns):
    """Match category values named in the question, e.g. 'in North'."""
    filters = {}
    for column in columns:
        values = df[column].dropna().unique()
        if len(values) > 50:
            continue
        found = [
            v for v in values
            if len(normalize(v)) >= 3 and has(question, normalize(v))
        ]
        if found:
            filters[column] = found
    return filters


def answer_data_question(df, question):
    question = normalize(question)

    if has(question, "how many row", "number of row"):
        return {"total_rows": len(df)}
    if has(question, "how many column", "number of column"):
        return {"total_columns": len(df.columns)}
    if has(question, "missing"):
        return {"missing_values": {k: int(v) for k, v in df.isnull().sum().items()}}
    if has(question, "duplicate"):
        return {"duplicate_rows": int(df.duplicated().sum())}

    if has(question, "not", "except", "excluding", "without"):
        return {"message": "Exclusions are not supported yet."}

    numeric = df.select_dtypes(include="number").columns.tolist()
    text = [c for c in df.columns if c not in numeric]

    metric = find_column(question, numeric)
    group = find_column(question, text)

    filters = find_filters(question, df, text)
    for column, values in filters.items():
        df = df[df[column].isin(values)]

    top = re.search(r"\btop (\d+)\b", question)
    top_n = int(top.group(1)) if top else None
    highest = has(question, "highest", "maximum", "most", "top", "best", "max")
    lowest = has(question, "lowest", "minimum", "least", "worst", "min")
    average = has(question, "average", "mean", "avg")
    total = has(question, "total", "sum")
    counting = has(question, "count", "how many", "number of")
    # 'how many units' means add up the quantities, not count the rows
    if metric and has(normalize(metric), *ALIASES["quantity"]):
        total, counting = total or counting, False

    def with_filters(result):
        if filters:
            result["filters"] = {c: [str(v) for v in vals] for c, vals in filters.items()}
        return result

    if group and (metric or counting):
        if highest or lowest:
            top_n = top_n or 1
        ascending = lowest and not highest

        if counting and not total:
            counts = df.groupby(group).size().sort_values(ascending=ascending)
            if top_n:
                counts = counts.head(top_n)
            return with_filters({
                "group_column": group,
                "aggregation": "count",
                "results": [{"group": str(g), "value": int(v)} for g, v in counts.items()],
            })

        return with_filters(get_group_analysis(
            df, group, metric, "mean" if average else "sum", top_n, ascending
        ))

    if counting and filters and not metric:
        return with_filters({"matching_rows": len(df)})

    if metric:
        if average or total:
            return with_filters(get_numerical_summary(df, metric))
        if top_n:
            rows = df.nlargest(top_n, metric)
            return with_filters({"records": rows.astype(object).where(rows.notna(), None).to_dict("records")})
        if highest:
            return with_filters(get_highest_record(df, metric))
        if lowest:
            return with_filters(get_lowest_record(df, metric))

    return {
        "message": "Question not understood. Please mention an operation and a column.",
        "numerical_columns": [str(c) for c in numeric],
    }
