from ast import Name

import requests

url = "https://jsonplaceholder.typicode.com/comments"
response = requests.get(url)

data = response.json()

for d in data:
    print(f"Name: {d['name']}, Email: {d['email']}, Body: {d['body']}\n")