# ⚡ CableWise  
### _Field Engineer’s Cable Sizing Tool (IS Standards Compliant)_

**CableWise** is a professional-grade smart tool designed for **electrical engineers and field technicians** to calculate the required **cable size** quickly and accurately, based on Indian Standards (IS 694, IS 7098, IS 3961, and IS 732).  
The app works **completely offline** and performs all calculations **locally** on your device — ideal for field use where network connectivity is limited.

🌐 **Live App:** [https://cable-wizard-075fac5e.base44.app/](https://cable-wizard-075fac5e.base44.app/)

---

## 🧭 Features
- ⚙️ **IS Standards Compliant:** Built following IS 694, IS 7098, IS 3961 & IS 732 guidelines.  
- 📶 **Offline Mode:** All calculations happen locally — no server required.  
- 📱 **Responsive Design:** Mobile-friendly interface for quick on-site usage.  
- 🔋 **Supports Single & Three Phase Systems.**  
- 🧮 **Accurate Voltage Drop Calculation & Current Capacity Validation.**  
- 💡 **Professional Insights:** Provides explanations and recommendations for each result.  

---

## 🧮 Example Calculation

### Input Parameters

| Parameter | Value |
|------------|--------|
| Load Current | 40 A |
| System Voltage | 230 V |
| Max Allowable Voltage Drop | 1.8 % |
| Cable Length | 50 m |
| Conductor Material | Copper (Cu) |
| Supply System | AC Single Phase |

---

## 📘 Step-by-Step Expert Analysis

### Step 1️⃣ – Determine K Factor  
For **Single Phase**,  
\[
K = 2
\]  

For **Three Phase**,  
\[
K = \sqrt{3} = 1.732
\]

**Here:** K = 2

---

### Step 2️⃣ – Calculate Allowable Voltage Drop  
\[
V_d = 230 \times \frac{1.8}{100} = 4.14 \text{ V}
\]

This means the total voltage drop should not exceed **4.14 V**.

---

### Step 3️⃣ – Test Standard Cable Sizes  
As per **IS 694** and **IS 7098**, test each size until both current capacity and voltage drop are within limits.

| Cable Size (mm²) | Resistance (Ω/km) | Current Capacity (A) | Voltage Drop (%) | Result |
|-------------------|--------------------|----------------------|------------------|---------|
| 1.5 | 12.1 | 17.5 | — | ❌ Too small |
| 2.5 | 7.41 | 24 | — | ❌ Too small |
| 4 | 4.61 | 32 | — | ❌ Too small |
| 6 | 3.08 | 41 | — | ❌ Slightly low |
| 10 | 1.83 | 57 | 3.18 | ❌ VD too high |
| 16 | 1.15 | 73 | 2.00 | ❌ VD too high |
| **25** | **0.727** | **95** | **1.26** | ✅ Within limit |

---

### Step 4️⃣ – Voltage Drop Check for Final Selection  
\[
V_d = \frac{2 \times 40 \times 50 \times 0.727}{1000} = 2.91 \text{ V}
\]  
\[
V_d\% = \frac{2.91}{230} \times 100 = 1.26\%
\]

✅ **Within 1.8% allowable limit**

---

### ✅ Final Recommended Cable Size  
| Parameter | Value |
|------------|--------|
| **Cable Type** | Copper (Cu) |
| **Size** | **25 mm²** |
| **Voltage Drop** | 1.26% |
| **Status** | ✅ Within IS 732 limit |
| **Derating Considered** | Yes |

---

## ⚙️ Technical Reasoning

### Based on IS Standards:
1. **IS 3961:** Defines current-carrying capacity and derating factors.  
2. **IS 694 & IS 7098:** Define cable resistance per km and insulation types.  
3. **IS 732:** Recommends acceptable voltage drop limits for installations.

---

## 🧾 Design Requirements
To comply with IS standards, the cable must meet:
- **Current Carrying Capacity:** Must safely handle 125% of load current.  
- **Voltage Drop Limit:** Must remain below 1.8% for single-phase circuits.

---

## 📊 Summary of the Example

| Criteria | Requirement | Result | Status |
|-----------|-------------|---------|---------|
| Load Current | 40 A | 40 A | ✅ OK |
| Voltage Drop | ≤ 1.8% | 1.26% | ✅ OK |
| Current Capacity | ≥ 50 A (125% of 40A) | 95 A | ✅ OK |
| Conductor Material | Copper | — | ✅ OK |

**Final Decision:**  
25 mm² Copper Cable is the optimum size — satisfying both thermal and voltage drop conditions.

---

## 💼 Professional Recommendations
- Consider **ambient temperature**, **grouping**, and **installation method** for derating.  
- For **future load expansion**, select one size higher than required.  
- For **critical or sensitive equipment**, target **1.0–1.5% voltage drop**.  
- Ensure **protection devices (MCB/Fuse)** match cable current rating.  
- Verify **conduit or tray** size before installation.

---

## 🧰 Technical References
- **IS 694** – PVC Insulated Cables  
- **IS 7098** – XLPE Power Cables  
- **IS 3961** – Current Carrying Capacity and Derating Factors  
- **IS 732** – Voltage Drop and Electrical Installation Standards  

---

## 🧠 Tech Stack
- **Frontend:** React.js (Lovable / Bolt Builder)  
- **UI Framework:** Tailwind CSS  
- **Deployment:** Base44 / Netlify  
- **Computation:** Client-Side JavaScript Logic (offline)  

---


