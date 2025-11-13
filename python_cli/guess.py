import random

def play():
    secret = random.randint(1,50)
    tries = 0
    print("Guess a number 1-50")
    while True:
        tries += 1
        try:
            g = int(input("Your guess: ").strip())
        except ValueError:
            print("Enter integer")
            continue
        if g == secret:
            print(f"Correct in {tries} tries!")
            break
        print("Too low" if g < secret else "Too high")

if __name__ == "__main__":
    play()
