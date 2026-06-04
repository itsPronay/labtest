import requests

url = "https://jsonplaceholder.typicode.com/comments/1"

response = requests.delete(url)

print(response.status_code)