import random
import string

def generate(length=12, level="medium"):
    sets = {
        "low": string.ascii_letters,
        "medium": string.ascii_letters + string.digits,
        "high": string.ascii_letters + string.digits + string.punctuation
    }
    pool = sets.get(level, sets["medium"])
    return ''.join(random.choice(pool) for _ in range(max(4, int(length))))

if __name__ == "__main__":
    length = input("Length (default 12): ").strip() or "12"
    level = input("Level (low/medium/high): ").strip().lower() or "medium"
    print("Password:", generate(int(length), level))
