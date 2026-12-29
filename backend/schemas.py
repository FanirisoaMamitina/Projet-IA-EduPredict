from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

YesNo = Literal["yes", "no"]


class Student(BaseModel):
    model_config = ConfigDict(extra="forbid")

    reference: str = Field("", max_length=30, description="Référence anonymisée, jamais un nom")
    age: int = Field(ge=15, le=22)
    studytime: int = Field(ge=1, le=4, description="1: <2 h, 2: 2-5 h, 3: 5-10 h, 4: >10 h par semaine")
    failures: int = Field(ge=0, le=3, description="Échecs antérieurs")
    absences: int = Field(ge=0, le=93)
    Medu: int = Field(ge=0, le=4, description="Études de la mère")
    Fedu: int = Field(ge=0, le=4, description="Études du père")
    health: int = Field(ge=1, le=5, description="1: très mauvaise, 5: très bonne")
    G1: int = Field(ge=0, le=20, description="Note de première période")
    famsup: YesNo
    schoolsup: YesNo
    internet: YesNo
    activities: YesNo
