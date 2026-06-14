import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    from database import init_db
    init_db()
    yield

app = FastAPI(title="CSA Intelligence Hub", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from routes.companies import router as companies_router
from routes.pipeline import router as pipeline_router
from routes.agents import router as agents_router

app.include_router(companies_router)
app.include_router(pipeline_router)
app.include_router(agents_router)

@app.get("/api/health")
def health():
    return {"status": "ok", "version": "0.1.0"}
