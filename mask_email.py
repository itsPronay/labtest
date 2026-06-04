def mask_email(email):
    user, domain = email.split("@")
    return user + "@*******.***"

# Example
print(mask_email("Eliseo@gardner.biz"))