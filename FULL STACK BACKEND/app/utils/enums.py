from enum import Enum

class PriorityEnum(str, Enum):
    high = "HIGH"
    medium = "MEDIUM"
    low = "LOW"

class RequestTypeEnum(str, Enum):
    it = "IT"
    hr = "HR"
    facilities = "Facilities"
