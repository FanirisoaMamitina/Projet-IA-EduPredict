FROM python:3.12-slim
WORKDIR /app
COPY backend/requirements.txt backend/requirements.txt
COPY ml/requirements.txt ml/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt
COPY ml ml
COPY backend backend
# Le modèle est réentraîné ici : mêmes versions à l'entraînement et à l'exécution
RUN python ml/train.py
RUN mkdir /data
ENV DB_PATH=/data/edupredict.db
EXPOSE 8000
CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
