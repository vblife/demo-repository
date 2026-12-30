"""Safe division helper for sandbox W1/W2 review test.

Contract:
- divide(a, b) MUST return None when b == 0 (never raise ZeroDivisionError).
"""

def divide(a, b):
    if b == 0:
        return None
    return a / b
