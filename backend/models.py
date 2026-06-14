from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    website = Column(String, nullable=True)
    city = Column(String, nullable=True)
    state = Column(String, nullable=True)
    segment = Column(String, nullable=True)
    status = Column(String, nullable=False, default="DISCOVERED")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    evidence_list = relationship("Evidence", back_populates="company", cascade="all, delete-orphan")
    analysis = relationship("Analysis", back_populates="company", uselist=False, cascade="all, delete-orphan")
    score = relationship("Score", back_populates="company", uselist=False, cascade="all, delete-orphan")
    contacts = relationship("Contact", back_populates="company", cascade="all, delete-orphan")
    activities = relationship("Activity", back_populates="company", cascade="all, delete-orphan")

class Evidence(Base):
    __tablename__ = "evidences"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    evidence_type = Column(String, nullable=False)
    source = Column(String, nullable=True)
    confidence = Column(Float, default=0.0)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="evidence_list")

class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), unique=True, nullable=False)
    summary = Column(Text, nullable=True)
    estimated_size = Column(String, nullable=True)
    complexity = Column(String, nullable=True)
    likely_pains = Column(Text, nullable=True)
    opportunities = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="analysis")

class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), unique=True, nullable=False)
    complexity_score = Column(Float, default=0)
    pain_score = Column(Float, default=0)
    digital_score = Column(Float, default=0)
    financial_score = Column(Float, default=0)
    urgency_score = Column(Float, default=0)
    fit_score = Column(Float, default=0)
    icp_score = Column(Float, default=0)
    ranking_score = Column(Float, default=0)
    why_now_score = Column(Float, default=0)
    classification = Column(String, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="score")

class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    name = Column(String, nullable=True)
    role = Column(String, nullable=True)
    email = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
    decision_maker = Column(Boolean, default=False)

    company = relationship("Company", back_populates="contacts")

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    type = Column(String, nullable=True)
    status = Column(String, nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="activities")
