# Integrate Role-Based Data into AI Agent

The goal is to feed the agent specific **Employee**, **HR**, and **Admin** data. By giving the agent access to this data, it provides personalized and role-specific answers.

We have successfully added 5 Employee profiles, 3 HR representative profiles, and the System Admin data.

## Localhost Access

**Main Single Local Host Link:** [http://localhost:5173/](http://localhost:5173/)

## List of Questions the Agent Can Answer

Here are all the questions (and keyword variations) that the agent is capable of solving, based on the selected role:

### General Questions (Any Role)
- **"Where are my tax documents?"** / **"W-2"** / **"1099"** / **"withholding"**
- **"How do I update my direct deposit?"** / **"bank account"** / **"routing"**
- **"What is the 401k match?"** / **"retirement"** / **"pension"**
- **"Hi"** / **"Hello"**

### Employee Specific Questions
*Data is specific to the selected employee (e.g., Jane Doe, John Smith, Alice Johnson, Robert Brown, Emily Davis)*
- **"What is my PTO balance?"** / **"leave"** / **"vacation"** / **"sick"**
- **"What is my salary?"** / **"pay"** / **"earn"** / **"payslip"**
- **"Who am I?"** / **"my info"**

### HR Representative Specific Questions
*Data is aggregated from the company stats.*
- **"How many employees do we have?"** / **"headcount"** / **"open roles"**
- **"When is payroll?"** / **"payroll date"**
- **"What are the upcoming holidays?"** / **"holiday"**

### System Admin Specific Questions
*Data is from the system backend analytics.*
- **"What is the system status?"** / **"uptime"**
- **"Are there any unresolved tickets?"** / **"issue"**
- **"What is the agent usage today?"** / **"queries"**
