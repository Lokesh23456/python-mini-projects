def calculate():
    print("Smart Calculator")
    try:
        a = float(input("First number: ").strip())
        b = float(input("Second number: ").strip())
    except ValueError:
        print("Invalid numeric input")
        return

    op = input("Operation (+ - * /): ").strip()
    if op == "+":
        print("Result:", a + b)
    elif op == "-":
        print("Result:", a - b)
    elif op == "*":
        print("Result:", a * b)
    elif op == "/":
        if b == 0:
            print("Error: Division by zero")
        else:
            print("Result:", a / b)
    else:
        print("Unknown operation")

if __name__ == "__main__":
    calculate()
