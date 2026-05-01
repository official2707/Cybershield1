from pymongo import MongoClient
from datetime import datetime
import os

# Get MongoDB connection settings from environment variables
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB", "Cybershield")
MONGO_COLLECTION = os.getenv("MONGO_COLLECTION", "reports")

client = MongoClient(MONGO_URI)
db = client[MONGO_DB]
reports_collection = db[MONGO_COLLECTION]

def init_db():
    # MongoDB does not need explicit initialization; collections are created on first insert.
    pass

def save_report(report_id, filename, status, summary=None, results=None):
    report = {
        "id": report_id,
        "filename": filename,
        "status": status,
        "created_at": datetime.utcnow(),
        "summary": summary,
        "results": results
    }
    reports_collection.insert_one(report)

def update_report(report_id, status, summary=None, results=None):
    update_data = {"status": status}
    if summary:
        update_data["summary"] = summary
    if results:
        update_data["results"] = results
    reports_collection.update_one({"id": report_id}, {"$set": update_data})

def list_reports():
    return list(reports_collection.find({}, {"_id": 0}))  # Exclude MongoDB _id

def get_report(report_id):
    return reports_collection.find_one({"id": report_id}, {"_id": 0})
