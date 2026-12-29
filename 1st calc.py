print("Welcome to the simple calculator program!")
print ("made by STHAVIR")

print("You can perform the following operations:")
print("1. Addition")
print("2. Subtraction")
print("3. Multiplication")
print("4. Division")
print("5. Modulus")
print("6. Exponentiation")
print("7. Floor Division")
print("8. Average")
print("9. Square Root")
print("10. Exit")

operation = int(input("Enter the operation you want to perform (1-10): "))

print("You have selected operation number:", operation)

if operation == 10:
    print("Exiting the program. Goodbye!")
    exit()

print("Please enter two numbers to perform the operation.")

a = int(input ("Enter first number: "))
b = int(input ("Enter second number: ")) 

if operation == 1:
 
 def add (a,b):
    return (a+b)
 
 result = add(a, b)
 print("The sum is:", result)

elif operation == 2:
 
 def subtract (a,b):
    return (a-b)
 
 result = subtract(a, b)
 print("The difference is:", result)

elif operation == 3:

 def multiply (a,b):
    return (a*b)

 result = multiply(a, b)
 print("The product is:", result)

elif operation == 4:

 def divide (a,b):
    if b == 0:
        return "Error! Division by zero."
    else:
        return (a/b)

 result = divide(a, b)
 print("The quotient is:", result)

elif operation == 5:

 def modulus (a,b):
    if b == 0:
        return "Error! Division by zero."
    else:
        return (a%b)

 result = modulus(a, b)
 print("The modulus is:", result)

elif operation == 6:

 def exponent (a,b):
    return (a**b)

 result = exponent(a, b)
 print("The result of exponentiation is:", result)

elif operation == 7:

 def floor_division (a,b):
    if b == 0:
        return "Error! Division by zero."
    else:
        return (a//b)

 result = floor_division(a, b)
 print("The result of floor division is:", result)

elif operation == 8:

 def average (a,b):
    return ((a+b)/2)

 result = average(a, b)
 print("The average is:", result)

elif operation == 9:

   def power_of_b(a,b):
      return (a**b)

else:
 print("Invalid operation selected. Please choose a number between 1 and 9.")

