import asyncio
import json
import random
from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI(title="Skyeris Telemetry Stream")

# Helper function to generate fake real-time data
def generate_telemetry():
    return {
        "engine_rpm": random.randint(2500, 8000),
        "temperature_c": round(random.uniform(70.0, 110.0), 1),
        "altitude_m": round(random.uniform(1000.0, 10500.0), 1)
    }

@app.websocket("/ws/telemetry")
async def websocket_endpoint(websocket: WebSocket):
    # Accept the incoming connection from the frontend
    await websocket.accept()
    print("Client connected to telemetry stream!")
    
    try:
        # Create an endless loop to continuously push data
        while True:
            data = generate_telemetry()
            
            # Send the data as a JSON string to the frontend
            await websocket.send_text(json.dumps(data))
            
            # Pause for 1 second before sending the next reading
            # asyncio.sleep is used so we don't block the rest of the server
            await asyncio.sleep(1)
            
    except WebSocketDisconnect:
        print("Client disconnected from telemetry stream.")