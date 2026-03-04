def print_n_fibonacci(n):
    """
    Prints the first n numbers of the Fibonacci sequence.
    """
    if n <= 0:
        print("Please enter a positive integer.")
        return

    a, b = 0, 1
    print(f"First {n} Fibonacci numbers:")
    
    for _ in range(n):
        print(a, end=" ")
        # Calculate next Fibonacci number
        a, b = b, a + b
    print() # New line at the end

def main():
    try:
        user_input = input("How many Fibonacci numbers do you want to print? ")
        n = int(user_input)
        print_n_fibonacci(n)
    except ValueError:
        print("Invalid input! Please enter an integer.")

if __name__ == "__main__":
    main()
