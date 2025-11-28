# **App Name**: MediSync CMS

## Core Features:

- Patient Data Retrieval (cms-reader): Endpoint GET /patients that reads from a shared JSON file source.
- Patient Data Submission (cms-writer): Endpoint POST /patients to submit new patient data. This service must save the data to a local file at data/patients.json. If the file/folder doesn't exist, create it.
- Patient List Display (cms-frontend): Display the fetched list in a clean data table.
- Dockerization: Generate an optimized Dockerfile for EACH service.
- Configuration: Enable CORS on both backends to allow requests from any origin. Use Environment Variables for the API URLs in the frontend so they can be changed for Kubernetes.

## Style Guidelines:

- Primary: Deep blue (#3F51B5).
- Background: Light gray (#ECEFF1).
- Accent: Purple (#7E57C2).
- Font: 'Inter'.
- Clean, card-based layout.