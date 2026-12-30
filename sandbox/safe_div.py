"""Safe division helper for sandbox W1 review test.

Contract:
- divide(a, b) MUST return None when b == 0 (never raise ZeroDivisionError).
"""

def divide(a, b):
    # Intentional bug for sandbox W1: missing zero check
    return a / b
