import os
FILE = "tasks.txt"

def load():
    if not os.path.exists(FILE):
        return []
    with open(FILE, "r", encoding="utf-8") as f:
        return [line.rstrip("\n") for line in f]

def save(tasks):
    with open(FILE, "w", encoding="utf-8") as f:
        f.writelines(t + "\n" for t in tasks)

def main():
    tasks = load()
    while True:
        print("\n1.Add  2.View  3.Remove  4.Exit")
        cmd = input("Choose: ").strip()
        if cmd == "1":
            tasks.append(input("Task: ").strip())
            save(tasks)
        elif cmd == "2":
            for i,t in enumerate(tasks,1):
                print(i, t)
        elif cmd == "3":
            i = int(input("Number to remove: ").strip()) - 1
            if 0 <= i < len(tasks):
                tasks.pop(i); save(tasks)
        else:
            break

if __name__ == "__main__":
    main()
