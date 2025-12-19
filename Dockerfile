FROM python:3
WORKDIR /myapp
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 4200
CMD ["python","app.py"]


