def prepare_insights(eda_results):

    insights = f"""
    Dataset Analysis Summary:

    Total Rows: {eda_results['total_rows']}

    Total Columns: {eda_results['total_columns']}

    Missing Values:
    {eda_results['missing_values']}

    Duplicate Rows:
    {eda_results['duplicate_rows']}

    Numerical Statistics:
    {eda_results['numerical_statistics']}

    Categorical Statistics:
    {eda_results['categorical_statistics']}
    """

    return insights