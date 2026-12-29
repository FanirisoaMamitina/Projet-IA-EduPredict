from fastapi import APIRouter, Request

router = APIRouter()


@router.get("/health")
def health(request: Request):
    return {"status": "ok", "model_loaded": request.app.state.model is not None}


@router.get("/model/metrics")
def metrics(request: Request):
    return request.app.state.metrics
