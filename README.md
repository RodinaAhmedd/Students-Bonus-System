# Students-Bonus-System
A simple JavaScript system for managing student grades, applying bonus points, and displaying results in a color-coded HTML table with validation rules.


## 🚀 Features:

- Display all students in an HTML table
- Each student row shows:
  - Name
  - Attendance Percentage
  - Midterm Grade
  - Final Grade
  - Tasks Average
  - Total Score
  - Bonus Points
  - Final Grade (Total + Bonus)
- Manual bonus addition per student
- View detailed student information
- Automatic grade calculation
- Color-coded student status:
  - 🔴 **Failed** (Final Grade < 60)
  - 🟢 **Passed** (Final Grade between 60 and 90)
  - 🟡 **Excellent** (Final Grade > 90)


 ## ✅ Validation Rules:

The system ensures data accuracy by validating:

- Bonus must be an **integer**
- Bonus value must be **positive**
- Student must exist
- Final grade must **not exceed 100**
- All grades must be valid numbers
- Grades must be within allowed ranges
- No `null` or `undefined` values are allowed


## Technologies Used:

- HTML5
- CSS3
- JavaScript (Vanilla JS)
