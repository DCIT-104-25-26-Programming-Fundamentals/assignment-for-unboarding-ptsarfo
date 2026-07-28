def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


def divide(a, b):
    if b == 0:
        return None
    return round(a / b, 2)


def modulus(a, b):
    if b == 0:
        return None
    return a % b


def exponent(a, b):
    return a ** b


def format_number(x):
    if isinstance(x, float) and x.is_integer():
        return str(int(x))
    return str(x)


def display_menu():
    print('============================')
    print('     SIMPLE CALCULATOR')
    print('============================')
    print('1. Addition')
    print('2. Subtraction')
    print('3. Multiplication')
    print('4. Division')
    print('5. Modulus')
    print('6. Exponentiation')
    print('7. Quit')


def main():
    operations = {
        '1': ('+', add),
        '2': ('-', subtract),
        '3': ('*', multiply),
        '4': ('/', divide),
        '5': ('%', modulus),
        '6': ('**', exponent),
    }

    while True:
        display_menu()
        choice = input('Select an operation (1-7): ')

        if choice == '7':
            print('Goodbye!')
            break

        if choice not in operations:
            print('Error: Invalid choice. Please select a number from 1 to 7.')
            print()
            continue

        symbol, operation = operations[choice]
        a = float(input('Enter first number : '))
        b = float(input('Enter second number: '))

        result = operation(a, b)
        if result is None:
            print('Error: Cannot divide by zero.')
        else:
            print(f'Result: {format_number(a)} {symbol} {format_number(b)} = {format_number(result)}')

        print()


main()
