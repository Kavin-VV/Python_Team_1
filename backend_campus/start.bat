@echo off
echo Starting Campus Resource Management Backend...
echo.

cd campus

echo Checking migrations...
python manage.py makemigrations
python manage.py migrate

echo.
echo Starting development server...
echo API will be available at http://localhost:8000/api/
echo Admin panel at http://localhost:8000/admin/
echo.
echo Press Ctrl+C to stop the server
echo.

python manage.py runserver
