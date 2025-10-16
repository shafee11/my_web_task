from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers from the feature modules
from src.users.router import router as users_router
from src.visits.router import router as visits_router

app = FastAPI(title="Welcome to the Web Page")

# CORS (Cross-Origin Resource Sharing)
origins = ["http://localhost:3000", "http://127.0.0.1:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the routers
app.include_router(users_router, prefix="/api/v1/users", tags=["users"])
app.include_router(visits_router, prefix="/api/v1/visits", tags=["visits"])


@app.get("/")
def read_root():
    return {"message": "Welcome to the Web Page"}
