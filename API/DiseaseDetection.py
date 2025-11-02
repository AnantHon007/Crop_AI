# Python Example: Reading Entities
# Filterable fields: image_url, crop_type, detected_disease, confidence_score, severity, treatment_suggestions, prevention_tips, detection_date
import requests

def make_api_request(api_path, method='GET', data=None):
    url = f'https://app.base44.com/api/{api_path}'
    headers = {
        'api_key': '126b0a465c64491487488ee4b66b73a8',
        'Content-Type': 'application/json'
    }
    if method.upper() == 'GET':
        response = requests.request(method, url, headers=headers, params=data)
    else:
        response = requests.request(method, url, headers=headers, json=data)
    response.raise_for_status()
    return response.json()

entities = make_api_request(f'apps/68c03b76afaf942571288d03/entities/DiseaseDetection')
print(entities)

# Python Example: Updating an Entity
# Filterable fields: image_url, crop_type, detected_disease, confidence_score, severity, treatment_suggestions, prevention_tips, detection_date
def update_entity(entity_id, update_data):
    response = requests.put(
        f'https://app.base44.com/api/apps/68c03b76afaf942571288d03/entities/DiseaseDetection/{entity_id}',
        headers={
            'api_key': '126b0a465c64491487488ee4b66b73a8',
            'Content-Type': 'application/json'
        },
        json=update_data
    )
    response.raise_for_status()
    return response.json()