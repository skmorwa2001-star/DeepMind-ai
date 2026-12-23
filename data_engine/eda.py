
def perform_eda(df):

    # Dataset information
    rows, columns = df.shape

    # Missing values
    missing_values = df.isnull().sum().to_dict()

    # Duplicate records
    duplicates = int(df.duplicated().sum())

    # Data types
    data_types = {
        column: str(dtype)
        for column, dtype in df.dtypes.items()
    }

    # Numerical statistics
    numerical_stats = df.describe().to_dict()

    # Categorical statistics
    categorical_stats = {}

    for column in df.select_dtypes(include=["object", "category"]):
        categorical_stats[column] = {
            "unique_values": int(df[column].nunique()),
            "most_common": (
                str(df[column].mode().iloc[0])
                if not df[column].mode().empty else None
            )
        }

    return {
        "total_rows": rows,
        "total_columns": columns,
        "missing_values": missing_values,
        "duplicate_rows": duplicates,
        "data_types": data_types,
        "numerical_statistics": numerical_stats,
        "categorical_statistics": categorical_stats
    }
