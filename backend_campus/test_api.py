"""
Simple API test script
Run the Django server first: python manage.py runserver
Then run this script: python test_api.py
"""
import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_login():
    """Test login endpoint"""
    print("\n=== Testing Login ===")
    response = requests.post(f"{BASE_URL}/auth/login/", json={
        "email": "admin@campus.edu",
        "password": "password123"
    })
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    return data.get('token')

def test_get_resources(token):
    """Test get resources endpoint"""
    print("\n=== Testing Get Resources ===")
    headers = {"Authorization": f"Token {token}"}
    response = requests.get(f"{BASE_URL}/resources/", headers=headers)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} resources")
    return data

def test_get_bookings(token):
    """Test get bookings endpoint"""
    print("\n=== Testing Get Bookings ===")
    headers = {"Authorization": f"Token {token}"}
    response = requests.get(f"{BASE_URL}/bookings/", headers=headers)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} bookings")
    return data

def test_get_stats(token):
    """Test stats endpoint"""
    print("\n=== Testing Stats ===")
    headers = {"Authorization": f"Token {token}"}
    response = requests.get(f"{BASE_URL}/bookings/stats/", headers=headers)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Stats: {json.dumps(data, indent=2)}")

def test_create_booking(token, resource_id):
    """Test create booking endpoint"""
    print("\n=== Testing Create Booking ===")
    headers = {"Authorization": f"Token {token}"}
    response = requests.post(f"{BASE_URL}/bookings/", headers=headers, json={
        "resource": resource_id,
        "booking_date": "2026-02-19",
        "start_time": "10:00",
        "end_time": "11:00",
        "purpose": "Test booking"
    })
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")

if __name__ == "__main__":
    try:
        # Test login
        token = test_login()
        
        if token:
            # Test other endpoints
            resources = test_get_resources(token)
            bookings = test_get_bookings(token)
            test_get_stats(token)
            
            # Test create booking if we have resources
            if resources:
                test_create_booking(token, resources[0]['id'])
            
            print("\n=== All tests completed! ===")
        else:
            print("Login failed!")
    except requests.exceptions.ConnectionError:
        print("\nError: Could not connect to the server.")
        print("Make sure the Django server is running: python manage.py runserver")
    except Exception as e:
        print(f"\nError: {e}")
