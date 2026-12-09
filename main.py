print("=== Password Strength Checker ===")

password = input("Enter a password: ")

score = 0

if len(password) >= 8:
    score += 1
else:
    print("- Use at least 8 characters.")

if any(ch.islower() for ch in password):
    score += 1
else:
    print("- Add lowercase letters.")

if any(ch.isupper() for ch in password):
    score += 1
else:
    print("- Add uppercase letters.")

if any(ch.isdigit() for ch in password):
    score += 1
else:
    print("- Add numbers.")

if any(ch in "!@#$%^&*()-_=+[]{};:,.<>?/" for ch in password):
    score += 1
else:
    print("- Add special characters.")

print("\nResult:")
if score <= 2:
    print("Strength: Weak")
elif score <= 4:
    print("Strength: Medium")
else:
    print("Strength: Strong")