def to_f(c): return (c * 9/5) + 32
def to_c(f): return (f - 32) * 5/9

if __name__ == "__main__":
    val = float(input("Temperature: ").strip())
    mode = input("Convert from (C/F): ").strip().upper()
    if mode == "C":
        print("F:", round(to_f(val),2))
    else:
        print("C:", round(to_c(val),2))
