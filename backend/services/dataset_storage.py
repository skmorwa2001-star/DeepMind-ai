
# Temporary storage for uploaded datasets

datasets = {}


def save_dataset(dataset_id, filename, df):
    datasets[dataset_id] = {
        "filename": filename,
        "data": df
    }


def get_dataset(dataset_id):
    return datasets.get(dataset_id)
