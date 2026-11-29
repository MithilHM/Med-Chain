# DBMS Project Demonstration & Viva Guide: MedChain

This guide outlines the complete demonstration script and talking points for presenting **MedChain** as a Database Management Systems (DBMS) capstone project.

---

## 1. Architectural Highlights (What Evaluators Look For)

| DBMS Principle | MedChain Implementation | Physical Database Evidence |
| :--- | :--- | :--- |
| **Relational Schema (3NF / BCNF)** | 30 normalized tables across clinical, administrative, and financial domains. | `patient`, `visit`, `doctor`, `hospital`, `diagnosis`, `disease`, `prescription`, `medication`, `insurance_claim`, `claim_item` |
| **Referential Integrity & Cascades** | Strict foreign key constraints with indexed lookup vectors to eliminate orphaned records. | `visit.patient_id -> patient.id`, `claim_item.claim_id -> insurance_claim.id`, `diagnosis.disease_id -> disease.id` |
| **ACID Transactions** | Multi-table atomic transactions with WAL (Write-Ahead Logging) journaling. | Concurrent claims review, consent grants with on-chain hash commits, and diagnosis recording. |
| **Complex Aggregations & Joins** | Multi-table inner/outer joins, grouping, conditional aggregates (`SUM(CASE)`), and cardinality reduction. | De-identified epidemiology queries, doctor throughput by department, and itemized billing reconciliation. |
| **Access Control & Privacy** | Role-Based Access Control (RBAC) + dynamic row/attribute filtering enforcing patient consent scope. | Centralized consent engine checking `consent.scope_json` prior to any analytical aggregate. |

---

## 2. Interactive 3-View DBMS Demo Flow

### Step 1: Enter the Dashboard (`http://localhost:3000`)
- **Action:** Open the web application. Right on the home dashboard, point out the **DBMS Capstone Evaluation Demo Mode** hub.
- **Talking Point:**
  > *"MedChain is built on an authoritative ACID relational core normalized to 3NF. To demonstrate our database architecture, we have structured the interface into three stakeholder query views: Researcher View, Hospital Admin View, and Insurance View."*

---

### Step 2: View 1 &mdash; 🔬 Researcher View (Privacy & Aggregations)
- **Goal:** Show how multi-table joins and consent verification prevent patient re-identification while enabling epidemiological research.
- **Action:** Click on the **Researcher View** card or click directly on any of its example SQL queries to open the **Database Inspector**.
- **Example Queries & DBMS Concepts:**

#### Query 1: Disease Prevalence Across De-Identified Cohorts
```sql
SELECT 
    d.code AS disease_code, 
    d.name AS disease_name, 
    COUNT(diag.id) AS total_diagnoses, 
    COUNT(DISTINCT v.patient_id) AS distinct_patients
FROM disease d
JOIN diagnosis diag ON diag.disease_id = d.id
JOIN visit v ON v.id = diag.visit_id
GROUP BY d.code, d.name
ORDER BY distinct_patients DESC;
```
- **DBMS Concept:** 3-Table Inner Join (`disease ⨝ diagnosis ⨝ visit`), `COUNT(DISTINCT)` to prevent duplicate encounter skew, `GROUP BY`, and `ORDER BY`.
- **Demonstration:** Click **"Execute Query"** in the pop-up modal. Point to the live table showing Type 2 Diabetes (`E11.9`) and Essential Hypertension (`I10`).

#### Query 2: Consent Scope & Research Authorization Audit
```sql
SELECT 
    rp.title AS project_title, 
    c.purpose, 
    c.status AS consent_status, 
    COUNT(p.id) AS consented_patients
FROM consent c
JOIN patient p ON p.id = c.patient_id
JOIN research_project rp ON rp.id = c.requester_project_id
GROUP BY rp.title, c.purpose, c.status;
```
- **DBMS Concept:** Foreign Key constraint validation across security/policy tables (`consent.patient_id` and `consent.requester_project_id`), Enum state aggregation (`GRANTED` vs `REVOKED`).

---

### Step 3: View 2 &mdash; 🏥 Hospital Admin View (Operations & Audits)
- **Goal:** Show multi-tenant departmental encounter throughput, conditional lab yield aggregation, and outer joins.
- **Action:** Select **Hospital Admin View** in the demo section and inspect the queries.

#### Query 1: Physician Encounter Workload & Departmental Throughput
```sql
SELECT 
    h.name AS hospital_name, 
    doc.display_name AS doctor_name, 
    doc.specialty, 
    COUNT(v.id) AS total_encounters
FROM hospital h
JOIN doctor doc ON doc.hospital_id = h.id
JOIN visit v ON v.doctor_id = doc.id
GROUP BY h.name, doc.display_name, doc.specialty;
```
- **DBMS Concept:** Hierarchical 3-table join (`hospital ⨝ doctor ⨝ visit`), cardinality roll-up grouped by hospital department.

#### Query 2: Laboratory Test Throughput & Abnormality Yield
```sql
SELECT 
    lt.name AS test_name, 
    lt.unit, 
    COUNT(lr.id) AS tests_conducted, 
    SUM(CASE WHEN lr.is_abnormal = 1 THEN 1 ELSE 0 END) AS abnormal_count
FROM lab_test lt
JOIN lab_result lr ON lr.lab_test_id = lt.id
GROUP BY lt.name, lt.unit;
```
- **DBMS Concept:** Conditional Aggregation using `SUM(CASE ...)` directly in SQL, avoiding multiple full-table scans.
- **Demonstration:** Point out the live table showing 16 HbA1c tests with 9 abnormal results detected.

#### Query 3: Patient Master Index & Encounter Chronology
```sql
SELECT 
    p.display_code, 
    p.sex, 
    p.date_of_birth, 
    COUNT(v.id) AS visit_count, 
    MAX(v.visit_at) AS latest_encounter
FROM patient p
LEFT JOIN visit v ON v.patient_id = p.id
GROUP BY p.id, p.display_code, p.sex, p.date_of_birth
LIMIT 10;
```
- **DBMS Concept:** `LEFT OUTER JOIN` semantics preserving newly admitted or zero-encounter patients in master census views, combined with `MAX(timestamp)` aggregation.

---

### Step 4: View 3 &mdash; 🛡️ Insurance View (Financial Ledger & Anomaly Detection)
- **Goal:** Demonstrate 1-to-N parent-child table decomposition (claim headers vs claim items), rule-based fraud detection, and financial sum aggregations.
- **Action:** Select **Insurance View** and open the Database Inspector.

#### Query 1: Claims Review Queue & Anomaly Flagging
```sql
SELECT 
    ic.id AS claim_id, 
    ip.name AS insurer, 
    pol.policy_reference, 
    ic.claimed_amount, 
    ic.status, 
    ic.review_flag, 
    ic.review_reason
FROM insurance_claim ic
JOIN insurance_policy pol ON pol.id = ic.policy_id
JOIN insurance_provider ip ON ip.id = pol.provider_id
ORDER BY ic.claimed_amount DESC;
```
- **DBMS Concept:** Multi-entity join linking claims to policy contracts and payer corporations, filtered and ordered by financial risk.

#### Query 2: Itemized Medical Billing Reconciliation
```sql
SELECT 
    ic.id AS claim_id, 
    ci.item_code, 
    ci.description, 
    ci.quantity, 
    ci.unit_cost, 
    ci.line_amount
FROM insurance_claim ic
JOIN claim_item ci ON ci.claim_id = ic.id
ORDER BY ci.line_amount DESC;
```
- **DBMS Concept:** Classic 1:N Master-Detail decomposition (3NF). Every claim separates into normalized line items with computed attributes (`line_amount = quantity * unit_cost`).
- **Demonstration:** Show how duplicate billing (duplicate CPT-99214 charge) is isolated at the item level.

#### Query 3: Payer Financial Exposure & Adjudication Totals
```sql
SELECT 
    ip.name AS provider_name, 
    COUNT(ic.id) AS claims_count, 
    SUM(ic.claimed_amount) AS total_claimed, 
    SUM(CASE WHEN ic.status = 'APPROVED' THEN ic.approved_amount ELSE 0 END) AS total_approved, 
    SUM(CASE WHEN ic.review_flag = 1 THEN 1 ELSE 0 END) AS flagged_claims
FROM insurance_provider ip
JOIN insurance_policy pol ON pol.provider_id = ip.id
JOIN insurance_claim ic ON ic.policy_id = pol.id
GROUP BY ip.name;
```
- **DBMS Concept:** Financial roll-up aggregation, multi-level entity joins, and balance sheet reconciliation.

---

## 3. How to Launch the Demo Live

### Terminal 1: Backend API
```powershell
cd c:\Users\Mithil H M\Downloads\MEDCHAIN\services\api
.\.venv\Scripts\python.exe -m uvicorn src.main:app --port 8000 --reload
```

### Terminal 2: Next.js Frontend
```powershell
cd c:\Users\Mithil H M\Downloads\MEDCHAIN\apps\web
npm run dev
```

Open browser at: **`http://localhost:3000`**
