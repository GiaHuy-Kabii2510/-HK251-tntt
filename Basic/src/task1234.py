import paho.mqtt.client as mqttclient
import time
import json
import threading

BROKER_ADDRESS = "app.coreiot.io"
PORT = 1883

# --- Device configuration ---
DEVICES = [
    {"id": "IOT_DEV_1", "username": "device_1", "password": "iot_device_1", "start_temp": 25,"lat": 10.772175109674038,"long":106.65789107082472},
    {"id": "IOT_DEV_2", "username": "device_2", "password": "iot_device_2", "start_temp": 30,"lat":10.880018410410052,"long":106.80633605864662}]



def subscribed(client, userdata, mid, granted_qos):
    print(f"[{userdata}] Subscribed...")

def recv_message(client, userdata, message):
    print(f"[{userdata}] Received: {message.payload.decode('utf-8')}")
    temp_data = {'value': True}
    try:
        jsonobj = json.loads(message.payload)
        if jsonobj['method'] == "setValue":
            temp_data['value'] = jsonobj['params']
            client.publish('v1/devices/me/attributes', json.dumps(temp_data), 1)
    except Exception as e:
        print(f"[{userdata}] Error parsing message: {e}")

def connected(client, userdata, flags, rc):
    if rc == 0:
        print(f"[{userdata}] Connected successfully!!")
        client.subscribe("v1/devices/me/rpc/request/+")
    else:
        print(f"[{userdata}] Connection failed with code {rc}")

def run_device(device):
    client = mqttclient.Client(client_id = device["id"], userdata=device["id"])
    client.username_pw_set(device["username"], device["password"])

    client.on_connect = connected
    client.on_subscribe = subscribed
    client.on_message = recv_message

    print(f"[{device['id']}] Connecting to {BROKER_ADDRESS}:{PORT}...")
    client.connect(BROKER_ADDRESS, PORT)
    client.loop_start()

    temp = device["start_temp"]
    humi = 50
    light = 100
    
    # ---- Send client attributes (latitude/longitude) once ----
    attributes = {
        "latitude": device["lat"],
        "longitude": device["long"]
    }
    client.publish("v1/devices/me/attributes", json.dumps(attributes), 1)
    print(f"[{device["id"]}] Published attributes: {attributes}")

    while True:
        collect_data = {
            'temperature': temp,
            'humidity': humi,
            'light': light
        }
        client.publish('v1/devices/me/telemetry', json.dumps(collect_data), 1)
        print(f"[{device['id']}] Sent telemetry: {collect_data}")

        temp += 1
        humi += 1
        light += 1
        time.sleep(5)

# --- Run both devices in parallel ---
threads = []
for d in DEVICES:
    t = threading.Thread(target=run_device, args=(d,))
    t.start()
    threads.append(t)

# Keep the main thread alive
for t in threads:
    t.join()
